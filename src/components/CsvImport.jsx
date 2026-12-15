
import { useState } from "react";
import Papa from "papaparse";
import { supabase } from "../lib/supabase";

function cleanNumber(value) {
    if (value === null || value === undefined || value === "") {
        return null;
    }

    const cleaned = String(value)
        .replace(/,/g, "")
        .trim()
        .toUpperCase();

    if (!cleaned || ["-", "N/A"].includes(cleaned)) {
        return null;
    }

    const match = cleaned.match(
        /^([+-]?(?:\d+\.?\d*|\.\d+))\s*([KMB])?\+?$/
    );

    if (!match) return null;

    const number = Number(match[1]);

    if (!Number.isFinite(number)) return null;

    const multiplier = {
        K: 1000,
        M: 1000000,
        B: 1000000000,
    };

    return number * (multiplier[match[2]] || 1);
}

function normalizeHeader(header) {
    return String(header)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function getValue(row, possibleHeaders) {
    for (const header of Object.keys(row)) {
        if (possibleHeaders.includes(normalizeHeader(header))) {
            return row[header];
        }
    }

    return "";
}

export default function CsvImport({ onImportComplete }) {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState("");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState([]);

    async function handleImport() {
        if (!file) {
            setMessage("Please select a CSV file.");
            return;
        }

        setLoading(true);
        setMessage("");
        setErrors([]);
        setProgress("Reading CSV file...");

        try {
            const result = await new Promise((resolve, reject) => {
                Papa.parse(file, {
                    header: true,
                    skipEmptyLines: true,
                    transformHeader: (header) => header.trim(),
                    complete: resolve,
                    error: reject,
                });
            });

            if (result.errors.length) {
                throw new Error(result.errors[0].message);
            }

            const validRows = [];
            const invalidRows = [];

            result.data.forEach((row, index) => {
                const domain = String(
                    getValue(row, ["sites", "site", "domain", "website"])
                )
                    .trim()
                    .toLowerCase()
                    .replace(/\/+$/, "");

                if (!domain) {
                    invalidRows.push(
                        `Row ${index + 2}: Missing website domain`
                    );
                    return;
                }

                const record = {
                    domain,
                    da: cleanNumber(
                        getValue(row, ["da", "domainauthority"])
                    ),
                    domain_rating: cleanNumber(
                        getValue(row, ["dr", "domainrating"])
                    ),
                    organic_traffic:
                        cleanNumber(
                            getValue(row, ["organictraffic", "traffic"])
                        ) ?? 0,
                    country:
                        String(getValue(row, ["country"]) || "").trim() ||
                        null,
                    category:
                        String(
                            getValue(row, ["niche", "category"])
                        ).trim() || null,
                    do_follow_links: cleanNumber(
                        getValue(row, ["dofollowlinks", "dofollow"])
                    ),
                    tat:
                        String(
                            getValue(row, ["tat", "turnaroundtime"])
                        ).trim() || null,
                };

                if (
                    (record.da !== null && record.da < 0) ||
                    (record.domain_rating !== null &&
                        record.domain_rating < 0) ||
                    record.organic_traffic < 0 ||
                    (record.do_follow_links !== null &&
                        record.do_follow_links < 0)
                ) {
                    invalidRows.push(
                        `Row ${index + 2}: Invalid negative number`
                    );
                    return;
                }

                validRows.push(record);
            });

            if (!validRows.length) {
                throw new Error(
                    "No valid website records found in CSV."
                );
            }

            // Remove duplicate domains from the same CSV.
            // If a domain appears more than once, the last row wins.
            const uniqueRows = [
                ...new Map(
                    validRows.map((row) => [row.domain, row])
                ).values(),
            ];

            setProgress("Removing old CSV data...");

            const { error: deleteError } = await supabase
                .from("websites")
                .delete()
                .not("id", "is", null);

            if (deleteError) {
                throw new Error(
                    `Could not clear old sites (check Supabase DELETE RLS policy): ${deleteError.message}`
                );
            }

            localStorage.removeItem("adsvangers_csv_sites");

            const batchSize = 100;
            let imported = 0;

            for (let i = 0; i < uniqueRows.length; i += batchSize) {
                const batch = uniqueRows.slice(i, i + batchSize);

                setProgress(
                    `Saving ${Math.min(
                        i + batch.length,
                        uniqueRows.length
                    )} of ${uniqueRows.length} websites...`
                );

                const { error } = await supabase
                    .from("websites")
                    .upsert(batch, {
                        onConflict: "domain",
                    });

                if (error) throw error;

                imported += batch.length;
            }

            setErrors(invalidRows);

            setMessage(
                `Successfully saved ${imported} websites to Supabase. ${validRows.length - uniqueRows.length} duplicate rows removed. ${invalidRows.length} invalid rows skipped.`
            );

            setProgress("Import completed!");

            setFile(null);

            // Notify the parent Admin component to refresh its data.
            if (onImportComplete) {
                await onImportComplete();
            }
        } catch (error) {
            setMessage(`Import failed: ${error.message}`);
            setProgress("");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            style={{
                padding: 24,
                maxWidth: 680,
                borderRadius: 14,
                border: "1px solid #e5e7eb",
                borderLeft: "4px solid #ff4500",
                backgroundColor: "#f8fafc",
            }}
        >
            <h2 style={{ margin: "0 0 6px", fontSize: 18, color: "#060a21" }}>
                Website CSV Import
            </h2>

            <p style={{ margin: "0 0 16px", fontSize: 13.5, color: "#4b5563" }}>
                Upload your AdsVangers website inventory CSV file.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
                <input
                    type="file"
                    accept=".csv,text/csv"
                    disabled={loading}
                    style={{
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "1px solid #d1d5db",
                        backgroundColor: "#ffffff",
                        fontSize: 13,
                    }}
                    onChange={(e) => {
                        setFile(e.target.files?.[0] || null);
                        setMessage("");
                        setErrors([]);
                        setProgress("");
                    }}
                />

                <button
                    onClick={handleImport}
                    disabled={!file || loading}
                    style={{
                        padding: "10px 22px",
                        borderRadius: 8,
                        border: "none",
                        backgroundColor: !file || loading ? "#cbd5e1" : "#ff4500",
                        color: "#ffffff",
                        fontSize: 13.5,
                        fontWeight: 700,
                        cursor: !file || loading ? "not-allowed" : "pointer",
                    }}
                >
                    {loading ? "Importing..." : "Import CSV"}
                </button>
            </div>

            {file && (
                <p style={{ margin: "12px 0 0", fontSize: 12.5, color: "#060a21" }}>
                    Selected: <strong>{file.name}</strong>
                </p>
            )}

            {progress && (
                <p style={{ margin: "10px 0 0", fontSize: 13, color: "#ff4500", fontWeight: 600 }}>
                    {progress}
                </p>
            )}
            {message && (
                <p style={{ margin: "10px 0 0", fontSize: 13, color: "#15803d", fontWeight: 600 }}>
                    {message}
                </p>
            )}

            {errors.length > 0 && (
                <div>
                    <h3>Skipped rows</h3>

                    <ul>
                        {errors.slice(0, 20).map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>

                    {errors.length > 20 && (
                        <p>
                            And {errors.length - 20} more errors.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

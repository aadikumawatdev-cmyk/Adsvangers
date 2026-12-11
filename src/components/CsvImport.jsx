
import { useState } from "react";
import Papa from "papaparse";
import { supabase } from "../lib/supabase";

function cleanNumber(value) {
    if (value === null || value === undefined || value === "") {
        return null;
    }

    const cleaned = String(value).replace(/,/g, "").trim();

    if (!cleaned) return null;

    const number = Number(cleaned);
    return Number.isFinite(number) ? number : null;
}

function normalizeHeader(header) {
    return String(header).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getValue(row, possibleHeaders) {
    const headers = Object.keys(row);

    for (const header of headers) {
        if (possibleHeaders.includes(normalizeHeader(header))) {
            return row[header];
        }
    }

    return "";
}

export default function CsvImport() {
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
                ).trim();

                if (!domain) {
                    invalidRows.push(`Row ${index + 2}: Missing website domain`);
                    return;
                }

                const doFollow = getValue(row, [
                    "dofollowlinks",
                    "dofollow",
                ]);

                const traffic = cleanNumber(
                    getValue(row, ["organictraffic", "traffic"])
                );

                // const record = {
                //   domain,
                //   da: cleanNumber(getValue(row, ["da", "domainauthority"])),
                //   domain_rating: cleanNumber(
                //     getValue(row, ["dr", "domainrating"])
                //   ),
                //   organic_traffic: traffic ?? 0,
                //   country: String(getValue(row, ["country"]) || "").trim() || null,
                //   category: String(
                //     getValue(row, ["niche", "category"])
                //   ).trim() || null,
                //   do_follow_links: cleanNumber(doFollow),
                //   tat: String(
                //     getValue(row, ["tat", "turnaroundtime"])
                //   ).trim() || null,
                // };

                const record = {
                    domain,
                    da: cleanNumber(getValue(row, ["da", "domainauthority"])),
                    domain_rating: cleanNumber(
                        getValue(row, ["dr", "domainrating"])
                    ),
                    organic_traffic: traffic ?? 0,
                    country: String(
                        getValue(row, ["country"]) || ""
                    ).trim() || null,
                    category: String(
                        getValue(row, ["niche", "category"])
                    ).trim() || null,
                    do_follow_links: cleanNumber(doFollow),
                    tat: String(
                        getValue(row, ["tat", "turnaroundtime"])
                    ).trim() || null,
                };


                if (
                    record.da !== null &&
                    record.da < 0 ||
                    record.domain_rating !== null &&
                    record.domain_rating < 0 ||
                    record.organic_traffic < 0 ||
                    record.do_follow_links !== null &&
                    record.do_follow_links < 0
                ) {
                    invalidRows.push(`Row ${index + 2}: Invalid negative number`);
                    return;
                }

                validRows.push(record);
            });

            if (!validRows.length) {
                throw new Error("No valid website records found in CSV.");
            }

            const batchSize = 100;
            let imported = 0;

            for (let i = 0; i < validRows.length; i += batchSize) {
                const batch = validRows.slice(i, i + batchSize);

                setProgress(
                    `Importing ${Math.min(i + batch.length, validRows.length)} of ${validRows.length}...`
                );

                const { error } = await supabase
                    .from("websites")
                    .upsert(batch, { onConflict: "domain" });

                if (error) {
                    throw error;
                }

                imported += batch.length;
            }

            setErrors(invalidRows);
            setMessage(
                `Successfully imported ${imported} records. ${invalidRows.length} rows skipped.`
            );
            setProgress("Import completed!");
            setFile(null);
        } catch (error) {
            setMessage(`Import failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ padding: 24, maxWidth: 650 }}>
            <h2>Website CSV Import</h2>

            <p>
                Upload your AdsVangers website inventory CSV file.
            </p>

            <input
                type="file"
                accept=".csv,text/csv"
                disabled={loading}
                onChange={(e) => {
                    setFile(e.target.files?.[0] || null);
                    setMessage("");
                    setErrors([]);
                }}
            />

            {file && <p>Selected: {file.name}</p>}

            <button
                onClick={handleImport}
                disabled={!file || loading}
                style={{ padding: "10px 20px", marginTop: 15 }}
            >
                {loading ? "Importing..." : "Import CSV"}
            </button>

            {progress && <p>{progress}</p>}
            {message && <p>{message}</p>}

            {errors.length > 0 && (
                <div>
                    <h3>Skipped rows</h3>
                    <ul>
                        {errors.slice(0, 20).map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                    {errors.length > 20 && (
                        <p>And {errors.length - 20} more errors.</p>
                    )}
                </div>
            )}
        </div>
    );
}

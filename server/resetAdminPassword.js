import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config({ path: './.env.local' })
console.log('SUPABASE_URL:', process.env.SUPABASE_URL)
console.log('SUPABASE_KEY loaded:', !!process.env.SUPABASE_SERVICE_ROLE_KEY)

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function resetAdminPassword() {
    const { data: users, error } =
        await supabase.auth.admin.listUsers()

    if (error) {
        console.error(error.message)
        return
    }

    const admin = users.users.find(
        user => user.email === 'ramavtarr45546@gmail.com'
    )

    if (!admin) {
        console.log('Admin user not found')
        return
    }

    // const { error: updateError } =
    //     await supabase.auth.admin.updateUserById(
    //         admin.id,
    //         { password: 'YOUR_NEW_PASSWORD' }
    //     )
    if (!process.env.ADMIN_NEW_PASSWORD) {
        console.error('Admin password missing in .env.local')
        return
    }

    const { error: updateError } =
        await supabase.auth.admin.updateUserById(
            admin.id,
            { password: process.env.ADMIN_NEW_PASSWORD }
        )

    if (updateError) {
        console.error(updateError.message)
        return
    }

    console.log('Admin password updated successfully!')
}

resetAdminPassword()
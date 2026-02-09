import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const requestUrl = new URL(request.url)
    const formData = await request.formData()
    const email = String(formData.get('email'))
    const password = String(formData.get('password'))
    const supabase = await createClient()

    console.log('Signup attempt for:', email)
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: `${requestUrl.origin}/auth/callback`,
        },
    })

    if (error) {
        console.error('Signup error:', error)
        return NextResponse.json({ error: error.message }, { status: 400 })
    }

    console.log('Signup successful (check email):', data)
    return NextResponse.json({ success: true, message: 'Check email to continue sign in process' }, { status: 200 })
}

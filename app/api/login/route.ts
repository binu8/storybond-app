import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const requestUrl = new URL(request.url)
    const formData = await request.formData()
    const email = String(formData.get('email'))
    const password = String(formData.get('password'))
    const supabase = await createClient()

    console.log('Login attempt for:', email)
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        console.error('Login error:', error)
        return NextResponse.json({ error: error.message }, { status: 401 })
    }

    console.log('Login successful for:', email)
    return NextResponse.json({ success: true }, { status: 200 })
}

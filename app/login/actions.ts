'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    redirect('/login?message=Credenciais inválidas. Verifique seu e-mail e senha.')
  }

  // Check user profile for super admin status
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_super_admin')
    .eq('id', data.user.id)
    .single()

  if (profile?.is_super_admin) {
    redirect('/select-brand')
  }

  // Check user brand memberships
  const { data: memberships } = await supabase
    .from('brand_members')
    .select('brand_id')
    .eq('user_id', data.user.id)

  if (memberships && memberships.length > 1) {
    redirect('/select-brand')
  } else if (memberships && memberships.length === 1) {
    const cookieStore = await cookies()
    cookieStore.set('current_brand_id', memberships[0].brand_id, { path: '/' })
    redirect('/dashboard')
  } else {
    // No brands assigned yet
    redirect('/select-brand')
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    redirect('/login?message=Could not authenticate user')
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

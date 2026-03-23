'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function selectBrandAction(formData: FormData) {
  const brandId = formData.get('brandId') as string
  
  if (brandId) {
    const cookieStore = await cookies()
    cookieStore.set('current_brand_id', brandId, { path: '/' })
    redirect('/dashboard')
  }
}

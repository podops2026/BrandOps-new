import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { selectBrandAction } from './actions';

export default async function SelectBrandPage() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  // Check if super admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_super_admin')
    .eq('id', user.id)
    .single();

  let brands: any[] = [];

  if (profile?.is_super_admin) {
    // Fetch all brands for super admin
    const { data: allBrands } = await supabase.from('brands').select('*');
    brands = (allBrands || []).map(b => ({ ...b, role: 'SUPER_ADMIN' }));
  } else {
    // Fetch user's specific brands
    const { data: memberships } = await supabase
      .from('brand_members')
      .select('role, brands(id, name)')
      .eq('user_id', user.id);
      
    brands = (memberships || []).map((m: any) => ({
      id: m.brands.id,
      name: m.brands.name,
      role: m.role
    }));
  }

  return (
    <div className="min-h-screen bg-[#070d1f] flex flex-col items-center justify-center relative overflow-hidden font-body selection:bg-secondary selection:text-on-secondary p-6">
      {/* Background Textures */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #191f31 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/5 blur-[120px] z-0"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-tertiary/5 blur-[120px] z-0"></div>

      <div className="z-10 w-full max-w-2xl">
        <div className="mb-10 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shadow-[0_0_20px_rgba(78,222,163,0.3)]">
              <span className="material-symbols-outlined text-on-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>apps</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#bcc7de] font-headline mb-2">Selecione uma Marca</h1>
          <p className="text-sm text-on-surface-variant">Escolha um workspace para continuar.</p>
        </div>

        {brands.length === 0 ? (
          <div className="glass-panel p-8 rounded-xl text-center border border-outline-variant/10 bg-[#0c1324]/80">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-4">inventory_2</span>
            <h3 className="text-lg font-bold text-on-surface mb-2">Nenhuma marca encontrada</h3>
            <p className="text-sm text-on-surface-variant mb-6">Você ainda não possui acesso a nenhuma marca no sistema.</p>
            {profile?.is_super_admin && (
              <p className="text-xs text-secondary">Como Super Admin, você pode criar uma nova marca no painel administrativo.</p>
            )}
          </div>
        ) : (
          <div className="grid gap-4">
            {brands.map(brand => (
              <form key={brand.id} action={selectBrandAction}>
                <input type="hidden" name="brandId" value={brand.id} />
                <button type="submit" className="w-full text-left glass-panel p-6 rounded-xl relative overflow-hidden group hover:border-secondary/50 transition-colors border border-outline-variant/10 bg-[#0c1324]/80 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center border border-outline-variant/20 group-hover:border-secondary/30 transition-colors">
                      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors">storefront</span>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-on-surface">{brand.name}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] uppercase tracking-widest text-secondary font-bold bg-secondary/10 px-2 py-0.5 rounded">{brand.role}</span>
                      </div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors">arrow_forward</span>
                </button>
              </form>
            ))}
          </div>
        )}
        
        <div className="mt-8 text-center">
          <Link href="/login" className="text-xs text-on-surface-variant hover:text-secondary transition-colors">
            Voltar para o Login
          </Link>
        </div>
      </div>
    </div>
  );
}

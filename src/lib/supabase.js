// Cadangan bila env build tidak diisi. Key publishable memang publik; data dilindungi RLS.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jzrclaqunwklgztgtgxg.supabase.co';
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_UdFqeRIkNgXTG-zL8RibfQ_FYI8U82D';

export const isConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

// supabase-js (±60 KB gzip) baru diunduh saat dibutuhkan, yaitu di panel admin.
// Halaman publik memanggil REST API langsung lewat fetch (lihat api.js) supaya ringan di HP.
let klien = null;
export function getSupabase() {
  if (!klien) {
    klien = import('@supabase/supabase-js')
      .then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_KEY))
      .catch((e) => {
        klien = null; // izinkan coba lagi kalau unduhan gagal (sinyal putus)
        throw e;
      });
  }
  return klien;
}

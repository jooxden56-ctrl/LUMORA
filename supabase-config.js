// LUMORA — Supabase client (ใช้ร่วมกันทุกหน้า)
// คีย์นี้เป็น publishable key ใส่ในเว็บได้ปลอดภัย ข้อมูลถูกป้องกันด้วย Row Level Security
const SUPABASE_URL = 'https://qucnxdvtxdaftcbuaksi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_lCi0lfYcRwxh3UhHJ0VHuA_hPKUbpzq';

window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

// URL ของโฟลเดอร์เว็บปัจจุบัน (ใช้ได้ทั้ง GitHub Pages และเปิดในเครื่อง)
window.appBase = location.href.replace(/[^/]*([?#].*)?$/, '');

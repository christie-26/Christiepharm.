// --- CHRISTIE CONNECTION ---
const SUPABASE_URL = "https://ipzmnyqvjqhralqilnwu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9eY474w_C65fHu3JC0UoJQ_jS9clFA2";
const CEO_WHATSAPP = "2347063184641";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
function notifyCEO(message) {
  const text = encodeURIComponent(message);
  window.open(`https://wa.me/${CEO_WHATSAPP}?text=${text}`, '_blank');
}

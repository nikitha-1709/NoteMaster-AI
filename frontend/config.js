  // ========================================
// NOTEMASTER AI - SUPABASE CONFIGURATION
// ========================================

const SUPABASE_URL = "https://bzcmwftiuvkdwlzcyten.supabase.co";

// Keep your existing Publishable key here
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OQvwU9XwVakN97hqbjilfA_xm-Yvli5";

// Check if Supabase SDK loaded
if (!window.supabase) {
    console.error("Supabase SDK failed to load!");
    alert("Supabase library not loaded. Check your internet connection.");
} else {

    // Initialize Supabase
    const supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

    // Make client available globally
    window.supabaseClient = supabaseClient;

    console.log("Supabase client initialized successfully!");
}
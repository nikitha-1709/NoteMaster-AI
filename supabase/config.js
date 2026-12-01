 // ========================================
// NOTEMASTER AI - SUPABASE CONFIGURATION
// ========================================

const SUPABASE_URL = "https://bzcmwftiuvkdwlzcyten.supabase.co/rest/v1/";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OQvwU9XwVakN97hqbjilfA_xm-Yvli5";
// Check whether Supabase SDK is loaded
if (!window.supabase) {
    console.error("Supabase SDK failed to load!");
    alert("Supabase library not loaded. Please check your internet connection.");
} else {

    // Create Supabase client
    const supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

    // Make client available to other JavaScript files
    window.supabaseClient = supabaseClient;

    console.log("Supabase client initialized successfully!");
}
console.log("Supabase connected successfully!");
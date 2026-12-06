const runtimeConfig = window.__APP_CONFIG__;

export const appConfig = {
  supabaseUrl:
    runtimeConfig?.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey:
    runtimeConfig?.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY,
  apiUrl: runtimeConfig?.VITE_API_URL || import.meta.env.VITE_API_URL,
};

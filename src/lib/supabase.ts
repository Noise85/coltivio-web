import { createClient } from "@supabase/supabase-js";
import { appConfig } from "./config";

const { supabaseUrl, supabaseAnonKey } = appConfig;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { flowType: "implicit" },
});

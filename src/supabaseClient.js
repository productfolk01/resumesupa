// supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://wuovdqljxovfgvrhsgxh.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1b3ZkcWxqeG92Zmd2cmhzZ3hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxNTE4NzQsImV4cCI6MjA3NzcyNzg3NH0.0ZjMAyEvkrv5SnST1Lz06DWMMZ1AJgiHzFWxqFO5m5Q";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log("✅ Supabase client initialized:", SUPABASE_URL);

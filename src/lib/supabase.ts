import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  'https://ktqnubghvwadpghwemgn.supabase.co'

const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0cW51YmdodndhZHBnaHdlbWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxODI3ODgsImV4cCI6MjA5Nzc1ODc4OH0.Qe9BVdbPSQOrrm8P9WyVJxWyoUwyH5QejLpTFUYTDec'

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
)
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://dyubkujctwpaqrorxcvo.supabase.co'
const supabaseKey = 'sb_publishable_en5ThM998sGzw6nfu9Ogzw_BCdIielj'
export const supabase = createClient(supabaseUrl, supabaseKey)
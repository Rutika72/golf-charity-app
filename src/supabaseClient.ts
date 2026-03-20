import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://mvycphizjrpubnugqfqp.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im12eWNwaGl6anJwdWJudWdxZnFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMTgyNDEsImV4cCI6MjA4OTU5NDI0MX0.3JoSwhUKxtS8gPX2HGOWRZSaTNqUHXo3S_leJeBOGvQ"

export const supabase = createClient(supabaseUrl, supabaseKey)
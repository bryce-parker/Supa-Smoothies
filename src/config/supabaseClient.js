import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ihvekoybxastfspyhytw.supabase.co';
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlodmVrb3lieGFzdGZzcHloeXR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyMTQwMjYsImV4cCI6MjA3MDc5MDAyNn0._-MiQDTIeAKYFEhWdtiTMl8Z96GcofIKqJD99obu3Oo';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

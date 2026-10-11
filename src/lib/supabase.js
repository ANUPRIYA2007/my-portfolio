/* ===================================================================
   ANUPRIYA R | SUPABASE CLIENT INTEGRATION
   =================================================================== */

import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://cwkkelasqrqkrfnyvnbs.supabase.co';
export const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3a2tlbGFzcXJxa3Jmbnl2bmJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE2OTcyODEsImV4cCI6MjEwNzI3MzI4MX0.bH6GkYIbwdD9sP56dbT6e2er3Cj-zDnIYtjHkRtEmTM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://rkypkihgvkyhewsipwgp.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJreXBraWhndmt5aGV3c2lwd2dwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjYzMjUyNjcsImV4cCI6MjA0MTkwMTI2N30.4nHh5nTk5YyXvPj3c_9xF9gVmM7KzX5pQ2hK8bvL9pE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {createClient} from '@supabase/supabase-js';

const SUPABASE_URL = 'https://yvnuizkepvutspwhbjzv.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl2bnVpemtlcHZ1dHNwd2hianp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxODM0OTQsImV4cCI6MjA5MTc1OTQ5NH0.tLSwLPq3enyduVzn9JX63gZ53cuX50bU4f3UOopWMiA';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

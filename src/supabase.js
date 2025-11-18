import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pifzuivfzfzeolhuvztp.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpZnp1aXZmemZ6ZW9saHV2enRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyNDk3OTUsImV4cCI6MjA3MjgyNTc5NX0.GL6Q_1lexRv8sa3Tr5JNiw6qcz_BL_YW_3UYf4rgpEU";

//устанавливаем связь между вашим проектом на ПК и БД
export const supabase = createClient(supabaseUrl, supabaseKey);

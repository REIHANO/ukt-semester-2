import { createClient} from '@supabase/supabase-js'

const url = 'https://pdebipmmxbbkojnwmzjv.supabase.co'
const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBkZWJpcG1teGJia29qbndtemp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NzAyOTEsImV4cCI6MjA5MDQ0NjI5MX0.V0C54IuXgllewyf6lUEF4L3uXJFOxNom45wI9sqCc0s'

export const supabase = createClient (url, key)
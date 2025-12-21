const { createClient } = require('@supabase/supabase-js');
let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
let serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  try {
    const fs = require('fs');
    if (fs.existsSync('.env.local')) {
      const envFile = fs.readFileSync('.env.local', 'utf8');
      supabaseUrl = supabaseUrl || envFile.split('\n').find(l => l.startsWith('NEXT_PUBLIC_SUPABASE_URL='))?.split('=')[1]?.trim();
      serviceKey = serviceKey || envFile.split('\n').find(l => l.startsWith('SUPABASE_SERVICE_ROLE_KEY='))?.split('=')[1]?.trim();
    }
  } catch (e) {
    // Ignore error if fs fails
  }
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdmin() {
  const email = 'admin@museum.com';
  const password = 'password123';

  console.log(`Creating admin user: ${email}...`);

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true
  });

  if (error) {
    if (error.message.includes('already registered')) {
      console.log('✅ Admin user already exists.');
    } else {
      console.error('❌ Error creating admin:', error.message);
    }
  } else {
    console.log('✅ Admin user created successfully.');
  }
}

createAdmin();

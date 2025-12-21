const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const client = new Client({
    connectionString: 'postgresql://postgres:postgres@127.0.0.1:54322/postgres',
});

async function run() {
    await client.connect();

    const sqlPath = path.join(__dirname, '../supabase/migrations/20251208_cms_tables.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('Running migration from:', sqlPath);
    console.log(sql);

    try {
        const res = await client.query(sql);
        console.log('Migration successful:', res);
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        await client.end();
    }
}

run();

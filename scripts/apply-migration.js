
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const connectionString = 'postgresql://postgres:postgres@127.0.0.1:54322/postgres';

async function run() {
    const client = new Client({ connectionString });
    await client.connect();

    try {
        const migrationPath = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '../supabase/migrations/20251214_add_slugs.sql');
        console.log(`Reading migration from: ${migrationPath}`);
        const sql = fs.readFileSync(migrationPath, 'utf8');
        console.log("Applying migration...");
        await client.query(sql);
        console.log("Migration applied successfully!");
    } catch (err) {
        console.error("Migration failed!", err);
    } finally {
        await client.end();
    }
}

run();

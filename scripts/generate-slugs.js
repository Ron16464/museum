const { createClient } = require('@supabase/supabase-js');

// Hardcoded keys from status output
const supabase = createClient(
    'http://127.0.0.1:54321', // URL
    'sb_secret_N7UND0UgjKTVK-Uodkm0Hg_xSvEMPvz' // Service Role Key
);

function slugify(text) {
    if (!text) return '';
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

async function run() {
    console.log("Starting slug generation...");

    // Artists
    const { data: artists } = await supabase.from('artists').select('*');
    for (const item of artists || []) {
        const slug = slugify(item.name);
        console.log(`Artist: ${item.name} -> ${slug}`);
        await supabase.from('artists').update({ slug }).eq('id', item.id);
    }

    // Movements
    const { data: movements } = await supabase.from('movements').select('*');
    for (const item of movements || []) {
        const slug = slugify(item.name);
        console.log(`Movement: ${item.name} -> ${slug}`);
        await supabase.from('movements').update({ slug }).eq('id', item.id);
    }

    // Artworks
    const { data: artworks } = await supabase.from('artworks').select('*');
    for (const item of artworks || []) {
        const slug = slugify(item.title); // Use title for artwork slug
        console.log(`Artwork: ${item.title} -> ${slug}`);
        await supabase.from('artworks').update({ slug }).eq('id', item.id);
    }

    console.log("Done!");
}

run();

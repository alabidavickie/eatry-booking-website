import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ysmhopbdxruhejoehmns.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzbWhvcGJkeHJ1aGVqb2VobW5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3MjE4NzYsImV4cCI6MjA4NzI5Nzg3Nn0.doYaIm69xXNm9J8swxYwTfY7TCChZs_YexaGKR_1jOM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const fallbacks = [
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=2000&auto=format&fit=crop"
];

async function checkAndFixImages() {
    const { data: dishes, error } = await supabase.from('dishes').select('id, name, image');
    if (error) {
        console.error("Error fetching dishes:", error);
        return;
    }

    let fallbackIndex = 0;

    for (const dish of dishes) {
        if (!dish.image.startsWith('http')) continue; // Skip local images

        try {
            const response = await fetch(dish.image, { method: 'HEAD' });
            if (!response.ok) {
                console.log(`[BROKEN] ${dish.name}: ${dish.image} (Status: ${response.status})`);

                const fallback = fallbacks[fallbackIndex % fallbacks.length];
                fallbackIndex++;

                await supabase
                    .from('dishes')
                    .update({ image: fallback })
                    .eq('id', dish.id);

                console.log(`  -> Fixed with fallback: ${fallback}`);
            } else {
                console.log(`[OK] ${dish.name}`);
            }
        } catch (err) {
            console.log(`[ERROR] ${dish.name}: ${dish.image} - ${err.message}`);

            const fallback = fallbacks[fallbackIndex % fallbacks.length];
            fallbackIndex++;

            await supabase
                .from('dishes')
                .update({ image: fallback })
                .eq('id', dish.id);

            console.log(`  -> Fixed with fallback: ${fallback}`);
        }
    }
    console.log("Image check and fix complete.");
}

checkAndFixImages();

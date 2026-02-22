import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ysmhopbdxruhejoehmns.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzbWhvcGJkeHJ1aGVqb2VobW5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3MjE4NzYsImV4cCI6MjA4NzI5Nzg3Nn0.doYaIm69xXNm9J8swxYwTfY7TCChZs_YexaGKR_1jOM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function linkImages() {
    const updates = [
        {
            nameMatch: "Smoky Party Jollof Rice",
            imagePath: "/images/jollof_rice_hero_1771730108286.png"
        },
        {
            nameMatch: "Classic Egusi Soup with Pounded Yam",
            imagePath: "/images/egusi_soup_pounded_yam_1771730124156.png"
        },
        {
            nameMatch: "Classic Beef Suya",
            imagePath: "/images/beef_suya_skewer_1771730140520.png"
        }
    ];

    for (const update of updates) {
        const { data: dishes, error: fetchError } = await supabase
            .from('dishes')
            .select('id')
            .eq('name', update.nameMatch);

        if (fetchError || !dishes || dishes.length === 0) continue;

        await supabase
            .from('dishes')
            .update({ image: update.imagePath })
            .eq('id', dishes[0].id);

        console.log(`Updated image for ${update.nameMatch}`);
    }
}

linkImages();

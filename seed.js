import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Load env vars manually for Node
const envPath = path.resolve(process.cwd(), '.env');
const envFile = fs.readFileSync(envPath, 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
        env[match[1]] = match[2].replace(/^"|"$/g, '');
    }
});

const supabaseUrl = env.VITE_SUPABASE_URL;
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seedDatabase() {
    console.log('Fetching menu data from existing data.js...');
    try {
        // Since data.js is simple JS, we can read it and eval it or just import it properly
        const dataPath = path.resolve(process.cwd(), 'src/data.js');
        const dataCss = fs.readFileSync(dataPath, 'utf8');

        // Extract the menuData array using regex pattern matching
        const match = dataCss.match(/export const menuData = (\[[\s\S]*?\]);/);

        if (!match) {
            throw new Error("Could not find menuData in data.js");
        }

        // Use Function to evaluate the array literal safely
        const menuData = new Function('return ' + match[1])();

        console.log(`Found ${menuData.length} items to seed.`);

        const cleanData = menuData.map(item => ({
            name: item.name,
            description: item.description,
            price: item.price,
            category: item.category,
            tags: item.tags || [],
            image: item.image
        }));

        console.log('Inserting into Supabase...');
        const { data, error } = await supabase
            .from('dishes')
            .insert(cleanData)
            .select();

        if (error) {
            console.error('Error inserting data:', error.message);
        } else {
            console.log(`Successfully inserted ${data.length} dishes.`);
        }
    } catch (e) {
        console.error('Failed to seed:', e);
    }
}

seedDatabase();

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ysmhopbdxruhejoehmns.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzbWhvcGJkeHJ1aGVqb2VobW5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3MjE4NzYsImV4cCI6MjA4NzI5Nzg3Nn0.doYaIm69xXNm9J8swxYwTfY7TCChZs_YexaGKR_1jOM';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const nigerianMenu = [
    // --- SOUPS & SWALLOWS ---
    {
        name: "Classic Egusi Soup with Pounded Yam",
        description: "Rich melon seed soup cooked with palm oil, crayfish, bitter leaf, assorted meats, and stockfish. Served with smooth, stretchy pounded yam.",
        price: 35.00,
        category: "Soups & Swallows",
        tags: ["Signature", "Traditional"],
        image: "/images/hero_fine_dining_1771689770453.png" // Temporary placeholder
    },
    {
        name: "Seafood Okra Soup with Fufu",
        description: "Viscous, deeply flavorful okra soup loaded with fresh prawns, crab, calamari, and smoked fish. Served with Cassava Fufu.",
        price: 42.00,
        category: "Soups & Swallows",
        tags: ["Chef Special", "Seafood"],
        image: "https://images.unsplash.com/photo-1548943487-a2e4142f5cb3?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Oha Soup with Garri (Eba)",
        description: "Authentic eastern Nigerian soup made with tender Oha leaves, cocoyam thickener, ogiri, and goat meat. Served with yellow Garri.",
        price: 32.00,
        category: "Soups & Swallows",
        tags: ["Traditional"],
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Edikaikong Soup with Wheat",
        description: "Highly nutritious vegetable soup from Calabar featuring fluted pumpkin leaves (Ugwu), waterleaf, periwinkles, and dried fish.",
        price: 38.00,
        category: "Soups & Swallows",
        tags: ["Healthy"],
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Banga Soup with Starch",
        description: "Delta-style palm nut extract soup infused with rare spices (beletete, aidan fruit) and fresh catfish. Served with yellow starch.",
        price: 45.00,
        category: "Soups & Swallows",
        tags: ["Premium", "Spicy"],
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Afang Soup with Semovita",
        description: "Rich, dark green soup made with finely shredded Afang (Okazi) leaves, waterleaf, and heavily stocked with beef and cow skin (Ponmo).",
        price: 36.00,
        category: "Soups & Swallows",
        tags: ["Traditional"],
        image: "https://images.unsplash.com/photo-1628294825227-84beec8fde64?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Efo Riro (Stir-fried Greens) with Amala",
        description: "Yoruba-style rich spinach stew cooked with locust beans (Iru), palm oil, and assorted offals. Served with dark Amala.",
        price: 34.00,
        category: "Soups & Swallows",
        tags: ["Classic"],
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Ogbono Soup with Pounded Yam",
        description: "A hearty, 'draw' soup made from wild mango seeds, deeply flavored with crayfish and palm oil, holding tender pieces of goat meat.",
        price: 30.00,
        category: "Soups & Swallows",
        tags: [],
        image: "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Bitterleaf Soup (Ofe Onugbu) with Fufu",
        description: "A staple from Anambra state. Thoroughly washed bitterleaf cooked with cocoyam paste, dried fish, and beef.",
        price: 33.00,
        category: "Soups & Swallows",
        tags: [],
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2000&auto=format&fit=crop"
    },

    // --- RICE DISHES ---
    {
        name: "Smoky Party Jollof Rice",
        description: "The crown jewel of Nigerian cuisine. Long-grain parboiled rice cooked in a rich, spicy, smoky tomato and pepper base. Served with fried plantains (Dodo) and moist grilled chicken.",
        price: 28.00,
        category: "Rice Dishes",
        tags: ["Signature", "Popular"],
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Designer Fried Rice with Gizdodo",
        description: "Nigerian-style fried rice loaded with mixed vegetables, liver cubes, and sweet corn. Served with a side of spicy Gizzard and Plantain mix.",
        price: 32.00,
        category: "Rice Dishes",
        tags: ["Weekend Special"],
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Ofada Rice with Ayamase Stew",
        description: "Locally grown, unpolished short-grain rice served on a banana leaf with the legendary 'Designer Stew' (green bell peppers, locust beans, bleached palm oil, assorted meats).",
        price: 40.00,
        category: "Rice Dishes",
        tags: ["Spicy", "Authentic"],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Coconut Rice with Croaker Fish",
        description: "Rice simmered gently in freshly extracted coconut milk and chicken broth. Served with a whole grilled croaker fish and spicy pepper sauce.",
        price: 35.00,
        category: "Rice Dishes",
        tags: ["Seafood"],
        image: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Asaro (Yam Porridge) with Snails",
        description: "Puna yam cooked into a soft, savory porridge with palm oil, crayfish, and leafy greens. Topped with spicy, crunchy giant African snails.",
        price: 38.00,
        category: "Rice Dishes",
        tags: ["Chef Special"],
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop"
    },

    // --- PROTEINS & GRILL (SUYA) ---
    {
        name: "Classic Beef Suya",
        description: "Thinly sliced, premium beef marinated in complex Yaji spice (peanut, ginger, cayenne), grilled over open coals. Served with fresh red onions, tomatoes, and extra spice.",
        price: 18.00,
        category: "Grill & Small Chops",
        tags: ["Street Food", "Spicy"],
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Chicken Suya",
        description: "Tender chicken breasts and thighs heavily coated in spicy peanut Yaji rub and flame-grilled. Served with cabbage slaw.",
        price: 16.00,
        category: "Grill & Small Chops",
        tags: ["Spicy"],
        image: "https://images.unsplash.com/photo-1558030006-450675308298?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Spicy Grilled Tilapia (Point & Kill)",
        description: "A whole, large Tilapia fish marinated overnight in a fiery habanero and ginger blend, roasted in foil. Served with a severe pepper dipping sauce and fries or yam chips.",
        price: 45.00,
        category: "Grill & Small Chops",
        tags: ["Sharing", "Seafood"],
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Nkwobi (Spicy Cow Foot)",
        description: "An eastern delicacy. Soft cow foot pieces tossed in a thick, spicy, palm oil paste flavored with Ugba (oil bean) and Utazi leaves.",
        price: 25.00,
        category: "Grill & Small Chops",
        tags: ["Traditional"],
        image: "https://images.unsplash.com/photo-1544025162-8e7c1f8eb4f9?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Isi Ewu (Goat Head Soup)",
        description: "Similar to Nkwobi but made exclusively with a carefully prepared goat head, resulting in a gelatinous, incredibly rich and spicy dish. Served in a traditional wooden mortar.",
        price: 30.00,
        category: "Grill & Small Chops",
        tags: ["Premium", "Traditional"],
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Peppered Snails",
        description: "Jumbo African land snails, boiled until tender then sautéed in a blisteringly hot, chunky pepper and onion sauce.",
        price: 28.00,
        category: "Grill & Small Chops",
        tags: ["Spicy", "Appetizer"],
        image: "https://images.unsplash.com/photo-1599487405238-d6e46dacc83d?q=80&w=2000&auto=format&fit=crop"
    },

    // --- APPETIZERS / SMALL CHOPS ---
    {
        name: "Lagos Party Small Chops Box",
        description: "The ultimate starter platter: Spring rolls, Samosas, Puff-Puff, Mosa (plantain fritters), and spicy peppered gizzards.",
        price: 22.00,
        category: "Grill & Small Chops",
        tags: ["Popular", "Sharing"],
        image: "https://images.unsplash.com/photo-1541525016013-d4d420600171?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Moi Moi (Steamed Bean Pudding)",
        description: "High-protein black-eyed pea pudding, blended with red bell peppers, onions, and spices, steamed in fresh broad leaves with boiled egg and flaked fish.",
        price: 12.00,
        category: "Grill & Small Chops",
        tags: ["Side", "Healthy"],
        image: "https://images.unsplash.com/photo-1606131731610-d98c2ca8eeec?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Akara (Bean Fritters)",
        description: "Deep-fried bean batter, crispy on the outside and airy inside, heavily spiced with habanero peppers and onions.",
        price: 10.00,
        category: "Grill & Small Chops",
        tags: ["Vegetarian"],
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2000&auto=format&fit=crop"
    },

    // --- SIDES ---
    {
        name: "Fried Plantains (Dodo)",
        description: "Sweet, ripe plantains fried to a golden caramelization.",
        price: 8.00,
        category: "Sides",
        tags: ["Vegetarian"],
        image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Extra Pounded Yam",
        description: "Smooth, perfectly stretchy pounded yam.",
        price: 6.00,
        category: "Sides",
        tags: [],
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Extra Garri (Eba)",
        description: "Yellow or White Garri, prepared firm.",
        price: 5.00,
        category: "Sides",
        tags: [],
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=2000&auto=format&fit=crop"
    },

    // --- DRINKS ---
    {
        name: "Chilled Zobo Drink",
        description: "A deeply refreshing, ruby-red hibiscus tea brewed with ginger, cloves, and pineapple chunks. Served chilled.",
        price: 8.00,
        category: "Beverages",
        tags: ["Healthy", "Cold"],
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Kunu Aya (Tiger Nut Milk)",
        description: "A sweet, creamy, dairy-free drink made from chilled, blended tiger nuts, dates, and coconut.",
        price: 10.00,
        category: "Beverages",
        tags: ["Vegan", "Sweet"],
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Chapman",
        description: "Nigeria's famous mocktail. A blend of Fanta, Sprite, Angostura bitters, grenadine, and freshly squeezed lemon/lime/cucumber over ice.",
        price: 12.00,
        category: "Beverages",
        tags: ["Signature"],
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Palm Wine (Fresh)",
        description: "Naturally sweet, mildly alcoholic sap tapped fresh from palm trees. Served chilled in a traditional calabash bowl.",
        price: 15.00,
        category: "Beverages",
        tags: ["Alcoholic", "Traditional"],
        image: "https://images.unsplash.com/photo-1584225064536-d0f206e93eb7?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Malt Drink (Malta Guinness)",
        description: "The classic, rich, non-alcoholic malt beverage. Served ice cold.",
        price: 5.00,
        category: "Beverages",
        tags: [],
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2000&auto=format&fit=crop"
    },
    {
        name: "Stout (Orijin or Guinness)",
        description: "Large bottle of premium Nigerian-brewed stout or herbal alcoholic bitter.",
        price: 9.00,
        category: "Beverages",
        tags: ["Alcoholic"],
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=2000&auto=format&fit=crop"
    },
];

async function seedNigerianMenu() {
    console.log('Purging old data...');
    // Delete all rows in the 'dishes' table
    const { error: deleteError } = await supabase
        .from('dishes')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000');

    if (deleteError) {
        console.error("Failed to clear database:", deleteError);
        return;
    }

    console.log(`Inserting ${nigerianMenu.length} New Nigerian dishes into Supabase...`);
    const { data, error } = await supabase
        .from('dishes')
        .insert(nigerianMenu)
        .select();

    if (error) {
        console.error('Error inserting data:', error);
    } else {
        console.log(`Successfully purged and re-seeded ${data.length} Nigerian dishes.`);
    }
}

seedNigerianMenu();

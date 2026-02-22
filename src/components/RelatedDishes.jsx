import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data'; // Keeping formatPrice utility
import { supabase } from '../lib/supabase';

export default function RelatedDishes({ currentCategory, title = "You May Also Like" }) {
    const { addToCart } = useCart();
    const [relatedDishes, setRelatedDishes] = useState([]);

    useEffect(() => {
        async function fetchRelated() {
            // Logic to find complementary categories based on current category
            let complementaryCategories = [];
            if (currentCategory === 'Soups & Swallows' || currentCategory === 'Rice Dishes') {
                complementaryCategories = ['Grill & Small Chops', 'Sides', 'Beverages'];
            } else if (currentCategory === 'Grill & Small Chops' || currentCategory === 'Sides') {
                complementaryCategories = ['Soups & Swallows', 'Rice Dishes', 'Beverages'];
            } else if (currentCategory === 'Beverages') {
                complementaryCategories = ['Grill & Small Chops', 'Rice Dishes'];
            }

            if (complementaryCategories.length === 0) return;

            const { data, error } = await supabase
                .from('dishes')
                .select('*')
                .in('category', complementaryCategories)
                .limit(10); // Fetch a small pool

            if (!error && data) {
                // Shuffle and pick 3
                const shuffled = data.sort(() => 0.5 - Math.random()).slice(0, 3);
                setRelatedDishes(shuffled);
            }
        }

        if (currentCategory) {
            fetchRelated();
        }
    }, [currentCategory]);

    if (relatedDishes.length === 0) return null;

    return (
        <section className="mt-16 pt-12 border-t border-border-light animate-fadeUp" style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}>
            <div className="flex justify-between items-center mb-8">
                <h3 className="font-heading text-2xl text-text-dark">{title}</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedDishes.map((dish, index) => (
                    <div key={dish.id} className="bg-bg-card rounded-xl p-4 shadow-sm border border-border-light transition-transform hover:-translate-y-1 hover:shadow-soft flex flex-col">
                        <Link to={`/dish?id=${dish.id}`} className="block flex-1">
                            <img src={dish.image} alt={dish.name} className="w-full h-[140px] object-cover rounded-lg mb-4" />
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-text-dark text-[0.95rem] leading-tight pr-2">{dish.name}</h4>
                                <span className="font-semibold text-accent-gold whitespace-nowrap">{formatPrice(dish.price)}</span>
                            </div>
                            <p className="text-sm text-text-light line-clamp-2 mb-4">{dish.description}</p>
                        </Link>
                        <button
                            onClick={() => addToCart({ ...dish, specialInstructions: '' })}
                            className="w-full py-2 bg-[#f4f4f4] hover:bg-accent-gold hover:text-white rounded-lg text-sm font-medium transition-colors mt-auto"
                        >
                            Add to Order
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import DishCard from '../components/DishCard';
import CartSidebar from '../components/CartSidebar';
import { supabase } from '../lib/supabase';

export default function Home() {
    const [activeCategory, setActiveCategory] = useState('Soups & Swallows');
    const [dishes, setDishes] = useState([]);
    const [loading, setLoading] = useState(true);

    const categories = ['Soups & Swallows', 'Rice Dishes', 'Grill & Small Chops', 'Sides', 'Beverages'];

    useEffect(() => {
        async function fetchDishes() {
            setLoading(true);
            const { data, error } = await supabase
                .from('dishes')
                .select('*');

            if (error) {
                console.error("Error fetching dishes:", error);
            } else if (data) {
                setDishes(data);
            }
            setLoading(false);
        }
        fetchDishes();
    }, []);

    const filteredDishes = dishes.filter(dish => dish.category === activeCategory);

    return (
        <>
            <Hero />

            {/* Chef's Specials */}
            <section className="container py-32 px-4 md:px-8">
                <div className="text-center mb-16">
                    <span className="uppercase tracking-[0.4em] text-accent-gold text-xs font-semibold mb-4 block">Curated Selection</span>
                    <h2 className="font-heading text-5xl md:text-6xl text-text-dark">Chef's Signatures</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                    <div className="group flex flex-col">
                        <div className="overflow-hidden aspect-[4/3] mb-8">
                            <img src="/images/jollof_rice_hero_1771730108286.png" alt="Smoky Party Jollof Rice" className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" />
                        </div>
                        <div className="flex flex-col flex-1 px-4">
                            <span className="text-xs font-semibold text-accent-gold uppercase tracking-[0.2em] mb-4">Signature</span>
                            <h3 className="font-heading text-4xl mb-4 text-text-dark">Smoky Party Jollof</h3>
                            <p className="text-text-light text-lg font-light flex-1 mb-8">The crown jewel of Nigerian cuisine. Long-grain parboiled rice cooked in a rich, spicy, smoky tomato and pepper base.</p>
                            <div className="flex justify-between items-center border-t border-border-light pt-6">
                                <span className="font-body text-xl text-text-dark font-medium">$28.00</span>
                                {/* Note: IDs might be different dynamically, but keeping the routing structure for now */}
                                <Link to="/dish?id=10" className="btn-outline">Reserve Dish</Link>
                            </div>
                        </div>
                    </div>
                    <div className="group flex flex-col">
                        <div className="overflow-hidden aspect-[4/3] mb-8">
                            <img src="/images/egusi_soup_pounded_yam_1771730124156.png" alt="Egusi Soup" className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" />
                        </div>
                        <div className="flex flex-col flex-1 px-4">
                            <span className="text-xs font-semibold text-accent-gold uppercase tracking-[0.2em] mb-4">Traditional</span>
                            <h3 className="font-heading text-4xl mb-4 text-text-dark">Egusi & Pounded Yam</h3>
                            <p className="text-text-light text-lg font-light flex-1 mb-8">Rich melon seed soup cooked with palm oil, crayfish, and assorted meats. Served with smooth, stretchy pounded yam.</p>
                            <div className="flex justify-between items-center border-t border-border-light pt-6">
                                <span className="font-body text-xl text-text-dark font-medium">$35.00</span>
                                <Link to="/dish?id=1" className="btn-outline">Reserve Dish</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="container grid grid-cols-1 lg:grid-cols-[200px_1fr_300px] gap-8 lg:gap-16 items-start pb-32 px-4 md:px-8">
                {/* Sidebar Categories */}
                <aside className="border-b border-border-light lg:border-none pb-4 lg:pb-0 whitespace-nowrap overflow-x-auto lg:overflow-visible no-scrollbar pt-8">
                    <h3 className="font-body text-accent-gold text-xs uppercase tracking-[0.2em] font-semibold mb-8 hidden lg:block">Collections</h3>
                    <ul className="flex lg:flex-col gap-6 lg:gap-8">
                        {categories.map(cat => (
                            <li key={cat} className="inline-block">
                                <button
                                    onClick={() => setActiveCategory(cat)}
                                    className={`text-sm uppercase tracking-widest transition-all duration-300 ${activeCategory === cat
                                        ? 'text-text-dark font-semibold'
                                        : 'text-text-light hover:text-text-dark'
                                        }`}
                                >
                                    {cat}
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Menu Grid */}
                <section className="pt-8">
                    <h2 className="text-4xl mb-12 font-heading text-text-dark hidden lg:block">{activeCategory}</h2>
                    {loading ? (
                        <div className="flex justify-center items-center py-24">
                            <i className="fa-solid fa-circle-notch fa-spin text-4xl text-accent-gold"></i>
                        </div>
                    ) : filteredDishes.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-20">
                            {filteredDishes.map((dish, i) => (
                                <DishCard key={dish.id} dish={dish} index={i} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-text-light py-8">No dishes found matching your criteria.</p>
                    )}
                </section>

            </main>
        </>
    );
}

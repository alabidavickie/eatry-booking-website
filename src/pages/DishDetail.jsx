import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data';
import CartSidebar from '../components/CartSidebar';
import RelatedDishes from '../components/RelatedDishes';
import { supabase } from '../lib/supabase';

export default function DishDetail() {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [dish, setDish] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDish() {
            setLoading(true);
            const { data, error } = await supabase
                .from('dishes')
                .select('*')
                .eq('id', id)
                .single();

            if (error || !data) {
                console.error("Dish not found", error);
                navigate('/');
            } else {
                setDish(data);
            }
            setLoading(false);
        }

        if (id) {
            fetchDish();
        } else {
            navigate('/');
        }
    }, [id, navigate]);

    if (loading) {
        return (
            <div className="container py-24 flex justify-center items-center min-h-[50vh]">
                <i className="fa-solid fa-circle-notch fa-spin text-4xl text-accent-gold"></i>
            </div>
        );
    }

    if (!dish) return null;

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart({ ...dish, specialInstructions });
        }
    };

    return (
        <div className="container grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 py-24 px-4 md:px-8">
            <div className="bg-bg-card rounded-2xl shadow-soft overflow-hidden animate-fadeUp">
                <div className="relative h-[300px] sm:h-[400px]">
                    <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                    <button onClick={() => navigate(-1)} className="absolute top-6 left-6 w-10 h-10 bg-bg-card/90 rounded-full flex items-center justify-center hover:-translate-y-1 transition-transform shadow-soft">
                        <i className="fa-solid fa-arrow-left"></i>
                    </button>
                </div>
                <div className="p-6 sm:p-8 md:p-12">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                        <div>
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {dish.tags.map(tag => (
                                    <span key={tag} className="text-[0.7rem] font-semibold uppercase tracking-wider bg-[#f0f0f0] px-3 py-1 rounded-full text-text-dark">{tag}</span>
                                ))}
                            </div>
                            <h1 className="font-heading text-3xl sm:text-4xl text-text-dark mb-2">{dish.name}</h1>
                        </div>
                        <span className="font-heading text-2xl sm:text-3xl font-bold text-accent-gold">{formatPrice(dish.price)}</span>
                    </div>
                    <p className="text-base sm:text-lg text-text-light mb-8 leading-relaxed">{dish.description}</p>

                    <div className="border-t border-border-light pt-8 mb-8">
                        <h3 className="font-heading text-xl mb-4">Special Instructions</h3>
                        <textarea
                            value={specialInstructions}
                            onChange={(e) => setSpecialInstructions(e.target.value)}
                            placeholder="Any allergies or dietary requirements?"
                            className="w-full p-4 rounded-xl border border-border-light bg-[#fafafa] min-h-[100px] outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-colors font-body resize-y"
                        ></textarea>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 items-center">
                        <div className="flex items-center gap-4 bg-[#f0f0f0] rounded-xl px-2 py-1 h-[56px] w-full sm:w-auto justify-between sm:justify-start">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                            >-</button>
                            <span className="w-8 text-center font-medium">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                            >+</button>
                        </div>
                        <button onClick={handleAddToCart} className="btn-primary flex-1 h-[56px] text-lg w-full whitespace-nowrap">
                            ADD TO ORDER - {formatPrice(dish.price * quantity)}
                        </button>
                    </div>
                </div>

                {/* Cross-Selling Component */}
                <div className="px-6 sm:px-8 md:px-12 pb-12">
                    <RelatedDishes currentCategory={dish.category} title="Complete Your Meal" />
                </div>

            </div>
            <CartSidebar />
        </div>
    );
}

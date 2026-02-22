import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { formatPrice } from '../data';
import CartSidebar from '../components/CartSidebar';
import RelatedDishes from '../components/RelatedDishes';

export default function Checkout() {
    const navigate = useNavigate();
    const { cart, clearCart } = useCart();
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [authWarning, setAuthWarning] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        restaurant: 'Downtown Branch',
        date: '',
        time: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = (e) => {
        e.preventDefault();
        setStep(step + 1);
    };

    const handlePlaceOrder = async () => {
        if (!user) {
            setAuthWarning(true);
            return;
        }

        setIsProcessing(true);

        const totalAmount = cart.reduce((sum, item) => sum + item.price, 0) * 1.08;

        // 1. Create the order record
        const { data: orderData, error: orderError } = await supabase
            .from('orders')
            .insert({
                user_id: user.id,
                total_amount: totalAmount,
                status: 'Preparing',
                restaurant: formData.restaurant
            })
            .select()
            .single();

        if (orderError) {
            console.error('Error creating order:', orderError);
            setIsProcessing(false);
            return;
        }

        // 2. Create the order items
        const orderItems = cart.map(item => ({
            order_id: orderData.id,
            dish_id: item.id,
            quantity: 1, // Simplifying qty for now since cart items are discrete
            special_instructions: ''
        }));

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems);

        if (itemsError) {
            console.error('Error creating order items:', itemsError);
            // Note: In production, consider rolling back the order here
        }

        setTimeout(() => {
            clearCart();
            setIsProcessing(false);
            navigate('/orders');
        }, 1500);
    };

    if (cart.length === 0) {
        return (
            <div className="container py-24 text-center">
                <h2 className="font-heading text-3xl mb-4">Your cart is empty</h2>
                <p className="text-text-light mb-8">Add some delicious dishes before proceeding to checkout.</p>
                <button onClick={() => navigate('/')} className="btn-primary">Return to Menu</button>
            </div>
        );
    }

    return (
        <div className="container grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 py-24 px-4 md:px-8">
            <div>
                <h1 className="font-heading text-4xl mb-2">Secure Checkout</h1>
                <p className="text-text-light mb-8">Complete your order details below.</p>

                {/* Step Indicator */}
                <div className="flex justify-between relative mb-12 max-w-[500px]">
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-border-light -z-10 -translate-y-1/2"></div>

                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= 1 ? 'bg-accent-gold text-white' : 'bg-bg-card border-none text-[#ccc]'}`}>1</div>
                        <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 1 ? 'text-accent-gold' : 'text-[#ccc]'}`}>Details</span>
                    </div>

                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= 2 ? 'bg-accent-gold text-white' : 'bg-border-light text-[#ccc]'}`}>2</div>
                        <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 2 ? 'text-accent-gold' : 'text-[#ccc]'}`}>Time</span>
                    </div>

                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= 3 ? 'bg-accent-gold text-white' : 'bg-border-light text-[#ccc]'}`}>3</div>
                        <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 3 ? 'text-accent-gold' : 'text-[#ccc]'}`}>Payment</span>
                    </div>
                </div>

                {/* Forms */}
                <div className="bg-bg-card rounded-2xl p-8 shadow-soft">
                    {step === 1 && (
                        <form onSubmit={handleNext} className="animate-fadeUp">
                            <h3 className="font-heading text-2xl mb-6 border-b border-border-light pb-4">Contact Information</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-semibold mb-2 text-text-dark">First Name</label>
                                    <input required name="firstName" value={formData.firstName} onChange={handleChange} type="text" className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-colors" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2 text-text-dark">Last Name</label>
                                    <input required name="lastName" value={formData.lastName} onChange={handleChange} type="text" className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-colors" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <label className="block text-sm font-semibold mb-2 text-text-dark">Email Address</label>
                                    <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-colors" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2 text-text-dark">Phone Number</label>
                                    <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-colors" placeholder="(555) 000-0000" />
                                </div>
                            </div>
                            <button type="submit" className="btn-primary w-full sm:w-auto px-8">Continue to Time</button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleNext} className="animate-fadeUp">
                            <h3 className="font-heading text-2xl mb-6 border-b border-border-light pb-4">Pickup Details</h3>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold mb-2 text-text-dark">Restaurant Location</label>
                                <select name="restaurant" value={formData.restaurant} onChange={handleChange} className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold outline-none transition-colors appearance-none bg-white">
                                    <option>Downtown Branch</option>
                                    <option>Westside Location</option>
                                    <option>Northpoint Mall</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <label className="block text-sm font-semibold mb-2 text-text-dark">Date</label>
                                    <input required name="date" value={formData.date} onChange={handleChange} type="date" className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold outline-none transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2 text-text-dark">Time</label>
                                    <input required name="time" value={formData.time} onChange={handleChange} type="time" className="w-full p-3 rounded-lg border border-border-light focus:border-accent-gold outline-none transition-colors" />
                                </div>
                            </div>

                            {/* Upsell section before payment */}
                            <div className="mb-8">
                                <RelatedDishes currentCategory="Beverages" title="Last Minute Additions?" />
                            </div>

                            <div className="flex gap-4">
                                <button type="button" onClick={() => setStep(1)} className="btn-outline px-8 bg-transparent text-text-light border-border-light hover:border-accent-gold hover:text-accent-gold">Back</button>
                                <button type="submit" className="btn-primary px-8">Continue to Payment</button>
                            </div>
                        </form>
                    )}

                    {step === 3 && (
                        <div className="animate-fadeUp">
                            <h3 className="font-heading text-2xl mb-6 border-b border-border-light pb-4">Payment Method</h3>
                            <div className="mb-6 p-4 border border-border-light rounded-xl hover:border-accent-gold cursor-pointer transition-colors bg-[#fafafa]">
                                <div className="flex items-center gap-3">
                                    <input type="radio" name="payment" defaultChecked className="accent-accent-gold w-4 h-4" />
                                    <span className="font-semibold">Pay at Restaurant</span>
                                </div>
                                <p className="text-sm text-text-light ml-7 mt-1">Pay conveniently when you pick up your order.</p>
                            </div>

                            {authWarning && (
                                <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100 flex items-center justify-between">
                                    <span>Please sign in or create an account to process your order.</span>
                                    <button onClick={() => navigate('/login')} className="bg-red-600 text-white px-4 py-2 rounded font-medium shadow-sm hover:bg-red-700 transition-colors">Sign In</button>
                                </div>
                            )}

                            <div className="flex gap-4 mt-8">
                                <button type="button" disabled={isProcessing} onClick={() => setStep(2)} className="btn-outline px-8 bg-transparent text-text-light border-border-light hover:border-accent-gold hover:text-accent-gold">Back</button>
                                <button
                                    onClick={handlePlaceOrder}
                                    disabled={isProcessing}
                                    className="btn-primary px-8 flex-1 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? (
                                        <><i className="fa-solid fa-circle-notch fa-spin"></i> Processing...</>
                                    ) : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <CartSidebar />
        </div>
    );
}

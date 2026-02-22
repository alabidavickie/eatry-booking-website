import { useState, useEffect } from 'react';
import { formatPrice } from '../data';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) {
                setLoading(false);
                return;
            }

            // Fetch orders with their related order_items and dish details
            const { data: ordersData, error: ordersError } = await supabase
                .from('orders')
                .select(`
                    id, 
                    created_at, 
                    total_amount, 
                    status, 
                    restaurant,
                    order_items (
                        quantity,
                        dishes (
                            id,
                            name,
                            image
                        )
                    )
                `)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (ordersError) {
                console.error('Error fetching orders:', ordersError);
            } else if (ordersData) {
                // Map the data to fit the existing UI structure
                const formattedOrders = ordersData.map(order => ({
                    id: order.id,
                    date: new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                    status: order.status,
                    restaurant: order.restaurant,
                    total_amount: order.total_amount,
                    items: order.order_items.map(item => ({
                        id: item.dishes.id,
                        name: item.dishes.name,
                        image: item.dishes.image,
                        price: 0 // Price is already aggregated in total_amount
                    }))
                }));
                setOrders(formattedOrders);
            }
            setLoading(false);
        };

        fetchOrders();
    }, [user]);

    if (!user && !loading) {
        return (
            <div className="container py-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
                <i className="fa-regular fa-user text-5xl text-[#e0e0e0] mb-6"></i>
                <h2 className="font-heading text-3xl mb-4 text-text-dark">Account Restricted</h2>
                <p className="text-text-light mb-8 max-w-md mx-auto">Please sign in to view your order history and manage your reservations.</p>
                <button onClick={() => navigate('/login')} className="btn-primary">Sign In</button>
            </div>
        );
    }

    return (
        <div className="container grid grid-cols-1 lg:grid-cols-[250px_1fr] flex-col-reverse gap-8 lg:gap-12 py-24 px-4 md:px-8">
            {/* Account Sidebar */}
            <aside className="border-t lg:border-t-0 border-border-light lg:border-none pt-8 lg:pt-0">
                <div className="flex items-center gap-4 mb-8 hidden lg:flex">
                    <div className="w-16 h-16 bg-accent-gold text-white rounded-full flex items-center justify-center text-2xl font-heading shadow-soft">
                        JD
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">John Doe</h3>
                        <p className="text-sm text-text-light">john@example.com</p>
                    </div>
                </div>
                <ul className="flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                    <li className="whitespace-nowrap"><a href="#" className="font-medium text-accent-gold block py-2 border-b-2 lg:border-b-0 lg:border-l-[3px] border-accent-gold lg:-ml-[2px] lg:pl-4">Order History</a></li>
                    <li className="whitespace-nowrap"><a href="#" className="text-text-light hover:text-text-dark block py-2 lg:pl-4 transition-colors">Reservations</a></li>
                    <li className="whitespace-nowrap"><a href="#" className="text-text-light hover:text-text-dark block py-2 lg:pl-4 transition-colors">Payment Methods</a></li>
                    <li className="whitespace-nowrap"><a href="#" className="text-text-light hover:text-text-dark block py-2 lg:pl-4 transition-colors">Settings</a></li>
                </ul>
            </aside>

            {/* Orders List */}
            <div className="mb-0 lg:mb-16">
                <div className="flex justify-between items-end border-b border-border-light pb-4 mb-8">
                    <h2 className="font-heading text-3xl text-text-dark">Past Orders</h2>
                    <span className="text-sm font-medium text-text-light bg-[#f0f0f0] px-3 py-1 rounded-full">{orders.length} Total</span>
                </div>

                <div className="flex flex-col gap-6">
                    {orders.length === 0 ? (
                        <div className="bg-bg-card p-12 rounded-2xl text-center shadow-soft border border-border-light">
                            <i className="fa-solid fa-receipt text-5xl text-[#e0e0e0] mb-4"></i>
                            <h3 className="font-heading text-2xl mb-2">No Past Orders</h3>
                            <p className="text-text-light mb-6">Looks like you haven't placed any orders yet.</p>
                            <Link to="/" className="btn-primary inline-block">Explore Menu</Link>
                        </div>
                    ) : (
                        orders.map(order => {
                            return (
                                <div key={order.id} className="bg-bg-card border border-border-light rounded-2xl p-6 lg:p-8 shadow-soft transition-transform hover:-translate-y-1 animate-fadeUp">
                                    <div className="flex flex-col sm:flex-row flex-wrap justify-between items-start mb-6 pb-6 border-b border-border-light gap-4">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                                <span className="font-bold text-lg text-text-dark">Order #{String(order.id).substring(0, 6)}</span>
                                                <span className="text-xs font-semibold uppercase tracking-wider bg-[#e8f5e9] text-[#2e7d32] px-2 py-1 rounded-md">{order.status}</span>
                                            </div>
                                            <p className="text-sm text-text-light"><i className="fa-regular fa-calendar mr-2"></i>{order.date}</p>
                                            <p className="text-sm text-text-light mt-1"><i className="fa-solid fa-location-dot mr-2"></i>{order.restaurant}</p>
                                        </div>
                                        <div className="sm:text-right w-full sm:w-auto flex justify-between sm:block border-t sm:border-t-0 pt-4 sm:pt-0">
                                            <span className="font-heading text-2xl font-bold text-text-dark">{formatPrice(order.total_amount)}</span>
                                            <button className="block text-accent-gold text-sm font-medium hover:underline mt-2">View Receipt <i className="fa-solid fa-arrow-right ml-1 text-xs"></i></button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {order.items.slice(0, 3).map((item, idx) => (
                                            <div key={idx} className="flex gap-4 items-center">
                                                <img src={item.image} alt={item.name} className="w-[60px] h-[60px] rounded-lg object-cover shadow-sm bg-[#f0f0f0]" />
                                                <div>
                                                    <h4 className="font-medium text-sm leading-tight text-text-dark mb-1">{item.name}</h4>
                                                    <span className="text-text-light text-sm bg-[#f5f5f5] px-2 py-0.5 rounded text-xs">Qty: 1</span>
                                                </div>
                                            </div>
                                        ))}
                                        {order.items.length > 3 && (
                                            <div className="flex items-center justify-center p-4 bg-[#fafafa] rounded-xl border border-dashed border-border-light">
                                                <span className="text-sm font-medium text-text-light">+{order.items.length - 3} more items</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}

import { useCart } from '../context/CartContext';
import { menuData, formatPrice } from '../data';
import { Link } from 'react-router-dom';

export default function CartSidebar() {
    const { cart, addToCart, removeFromCart, subtotal, tax, total } = useCart();

    return (
        <aside className="bg-bg-card rounded-xl p-6 shadow-soft sticky top-[100px] h-fit hidden lg:block">
            <div className="flex justify-between items-center mb-2">
                <h3 className="uppercase tracking-widest text-[1.1rem]">Your Cart</h3>
                <i className="fa-solid fa-cart-shopping text-text-light"></i>
            </div>
            <p className="text-sm text-text-light mb-6 border-b border-border-light pb-4">
                {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
            </p>

            {cart.length === 0 ? (
                <div className="text-center py-6 border-b border-border-light mb-6">
                    <i className="fa-solid fa-basket-shopping text-3xl text-border-light mb-3"></i>
                    <p className="text-text-light text-sm mb-6">Your cart is currently empty.</p>

                    <div className="text-left mt-4 border-t border-border-light pt-4">
                        <h4 className="font-heading text-sm text-text-dark mb-3 uppercase tracking-wider">Popular Additions</h4>
                        {menuData.filter(d => d.tags.includes('Popular')).slice(0, 2).map((item, i) => (
                            <div key={i} className="flex justify-between items-center mb-3 group">
                                <div>
                                    <h5 className="text-xs font-semibold text-text-dark leading-tight">{item.name}</h5>
                                    <span className="text-xs text-text-light">{formatPrice(item.price)}</span>
                                </div>
                                <button
                                    onClick={() => addToCart({ ...item, specialInstructions: '' })}
                                    className="w-6 h-6 rounded-full bg-[#f4f4f4] text-text-light hover:bg-accent-gold hover:text-white flex items-center justify-center transition-colors text-xs"
                                >
                                    <i className="fa-solid fa-plus"></i>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col gap-4 mb-6">
                    {cart.map((item, index) => (
                        <div key={index} className="flex gap-4 border-b border-border-light pb-4 animate-fadeUp">
                            <img src={item.image} alt={item.name} className="w-[60px] h-[60px] rounded-lg object-cover" />
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-medium text-[0.9rem] leading-tight mb-1">{item.name}</h4>
                                    <button onClick={() => removeFromCart(index)} className="text-text-light hover:text-red-500">
                                        <i className="fa-solid fa-xmark text-sm"></i>
                                    </button>
                                </div>
                                <span className="text-text-light text-sm">{formatPrice(item.price)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex flex-col gap-2 text-sm mb-6">
                <div className="flex justify-between">
                    <span className="text-text-light">Subtotal</span>
                    <span className="font-semibold text-text-dark">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-text-light">
                    <span>Tax</span>
                    <span>{formatPrice(tax)}</span>
                </div>
            </div>

            <Link
                to="/checkout"
                className={`btn-primary block w-full text-center ${cart.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}
            >
                CHECKOUT ({formatPrice(total)})
            </Link>
        </aside>
    );
}

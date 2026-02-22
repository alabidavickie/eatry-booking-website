import { useCart } from '../context/CartContext';

export default function Toast() {
    const { toastMessage } = useCart();

    if (!toastMessage) return null;

    return (
        <div className="fixed bottom-8 right-8 z-[1000] flex flex-col gap-2">
            <div className="bg-bg-card border-l-4 border-accent-gold rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.1)] p-4 flex items-center gap-4 min-w-[280px] toast-slide-in">
                <div className="text-accent-gold text-xl">
                    <i className="fa-solid fa-circle-check"></i>
                </div>
                <div>
                    <h4 className="font-heading font-semibold text-text-dark">Success</h4>
                    <p className="text-sm text-text-light">{toastMessage}</p>
                </div>
            </div>
        </div>
    );
}

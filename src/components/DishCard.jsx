import { Link } from 'react-router-dom';
import { formatPrice } from '../data';

export default function DishCard({ dish, index }) {
    // Use index to stagger animation
    const delay = (index % 6) * 0.05;

    return (
        <div
            className="group animate-fadeUp flex flex-col h-full"
            style={{ animationDelay: `${delay}s`, animationFillMode: 'backwards' }}
        >
            <Link to={`/dish?id=${dish.id}`} className="block relative overflow-hidden aspect-[4/5] mb-6">
                <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                />
                {dish.tags && dish.tags.includes('Chef Special') && (
                    <span className="absolute top-6 left-6 bg-text-dark text-white text-[10px] uppercase tracking-[0.2em] font-semibold px-4 py-2 z-10">
                        Chef's Special
                    </span>
                )}
            </Link>
            <div className="flex-1 flex flex-col px-2">
                <div className="flex justify-between items-start mb-3">
                    <Link to={`/dish?id=${dish.id}`} className="hover:text-accent-gold transition-colors block">
                        <h4 className="font-heading text-2xl text-text-dark leading-tight">{dish.name}</h4>
                    </Link>
                    <span className="font-body text-text-dark font-medium">{formatPrice(dish.price)}</span>
                </div>
                <p className="text-text-light text-sm font-light leading-relaxed mb-8 line-clamp-2 flex-1">{dish.description}</p>
                <Link to={`/dish?id=${dish.id}`} className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-text-dark border-b border-border-light hover:border-text-dark pb-1 transition-colors w-fit mt-auto">
                    Discover More
                </Link>
            </div>
        </div>
    );
}

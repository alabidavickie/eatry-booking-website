import { Link } from 'react-router-dom';

export default function Hero() {
    const scrollDown = () => {
        document.getElementById('menu-grid')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center text-center text-white overflow-hidden bg-center bg-cover bg-no-repeat bg-fixed"
            style={{ backgroundImage: `url('/images/jollof_rice_hero_1771730108286.png')` }}
        >
            <div className="absolute inset-0 bg-black/50 z-10 transition-all duration-1000"></div>

            <div className="relative z-20 w-full max-w-[1200px] px-6 animate-fadeUp flex flex-col items-center">
                <span className="uppercase tracking-[0.4em] text-accent-gold text-xs font-semibold mb-8">The Soul of West Africa</span>
                <h1 className="font-heading text-6xl md:text-[6rem] lg:text-[8rem] mb-6 leading-[1.05] text-white">
                    Authentic<br />Nigerian Excellence
                </h1>
                <p className="text-lg md:text-xl text-border-light font-body font-light mb-14 max-w-[550px] mx-auto opacity-90">
                    A symphony of spices crafted by world-class chefs. Immerse yourself in an ethereal luxury dining experience.
                </p>
                <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                    <Link to="/reservations" className="bg-accent-gold text-white px-12 py-5 rounded-none tracking-[0.25em] text-xs font-semibold uppercase hover:bg-white hover:text-black transition-all duration-500">
                        Reserve Your Table
                    </Link>
                    <button
                        onClick={scrollDown}
                        className="text-white uppercase tracking-[0.25em] text-xs font-semibold border-b border-white hover:border-accent-gold hover:text-accent-gold pb-1 transition-colors duration-500"
                    >
                        Explore Menu
                    </button>
                </div>
            </div>
        </section>
    );
}

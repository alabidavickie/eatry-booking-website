import { Link } from 'react-router-dom';

export default function OurStory() {
    return (
        <div className="container py-24 md:py-32 px-4 md:px-8 max-w-[1000px] animate-fadeUp">
            <div className="text-center mb-16">
                <span className="text-accent-gold font-semibold uppercase tracking-widest text-sm mb-2 block animate-fadeUp" style={{ animationDelay: '0.1s' }}>Our Heritage</span>
                <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-text-dark mb-6 animate-fadeUp" style={{ animationDelay: '0.2s' }}>
                    Crafting Culinary <br /> Masterpieces Since 1998
                </h1>
                <div className="w-24 h-[2px] bg-accent-gold mx-auto animate-fadeUp" style={{ animationDelay: '0.3s' }}></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                <div className="animate-fadeUp" style={{ animationDelay: '0.4s' }}>
                    <img src="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2000&auto=format&fit=crop" alt="Rich Nigerian Stew" className="w-full h-[500px] object-cover rounded-2xl shadow-soft" />
                </div>
                <div className="animate-fadeUp" style={{ animationDelay: '0.5s' }}>
                    <h2 className="font-heading text-3xl mb-6 text-text-dark">The Heart of Lagos</h2>
                    <p className="text-text-light text-lg leading-relaxed mb-6">
                        Aura Lagos was born from a profound vision: to elevate the rich, complex flavors of authentic Nigerian cuisine to the pinnacle of luxury fine dining. Founded by Executive Chef Adebayo Ogunlesi, our journey began not in culinary school, but in his grandmother's vibrant kitchen in the heart of Lagos.
                    </p>
                    <p className="text-text-light text-lg leading-relaxed">
                        Chef Adebayo later honed his craft in Michelin-starred establishments across Paris and London, but his heart always belonged to the fiery, deeply soulful dishes of West Africa. At Aura Lagos, he merges classical French technique with unapologetic, ancestral Nigerian spices.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24 flex-col-reverse md:flex-row-reverse">
                <div className="animate-fadeUp md:order-2" style={{ animationDelay: '0.6s' }}>
                    <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2000&auto=format&fit=crop" alt="Restaurant Interior" className="w-full h-[500px] object-cover rounded-2xl shadow-soft" />
                </div>
                <div className="animate-fadeUp md:order-1" style={{ animationDelay: '0.7s' }}>
                    <h2 className="font-heading text-3xl mb-6 text-text-dark">Uncompromising Ingredients</h2>
                    <p className="text-text-light text-lg leading-relaxed mb-6">
                        We believe that extraordinary dishes begin long before they reach our kitchen. Our commitment to authenticity drives us to source our core spices—like iru (locust beans), uziza, and ehuru—directly from local markets in Nigeria, ensuring the flavor profiles are exactly as they have been for generations.
                    </p>
                    <p className="text-text-light text-lg leading-relaxed">
                        Coupled with locally sourced, premium proteins like Grade A5 beef for our Suya and the freshest seafood for our signature Okra Soup, we let the natural brilliance of these ingredients speak for themselves on your palate.
                    </p>
                </div>
            </div>

            <div className="bg-bg-card border border-border-light rounded-2xl p-12 text-center shadow-soft animate-fadeUp" style={{ animationDelay: '0.8s' }}>
                <i className="fa-solid fa-quote-left text-4xl text-accent-gold/20 mb-6"></i>
                <h3 className="font-heading text-2xl md:text-3xl text-text-dark mb-8 leading-relaxed max-w-[700px] mx-auto">
                    "Our ultimate goal is not just to feed our guests, but to transport them back home. A meal here should be a journey—one that honors our heritage with every bite."
                </h3>
                <p className="font-semibold text-text-dark uppercase tracking-widest text-sm">— Adebayo Ogunlesi, Founder</p>

                <div className="mt-12 pt-8 border-t border-border-light flex justify-center gap-6">
                    <Link to="/" className="btn-primary px-8">Taste The Experience</Link>
                    <Link to="/reservations" className="btn-outline px-8">Book a Table</Link>
                </div>
            </div>
        </div>
    );
}

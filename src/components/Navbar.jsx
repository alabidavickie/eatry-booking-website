import { NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { user, signOut } = useAuth();
    const [initials, setInitials] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const fetchProfile = async () => {
            if (user) {
                const { data } = await supabase
                    .from('profiles')
                    .select('first_name, last_name')
                    .eq('id', user.id)
                    .single();

                if (data && data.first_name) {
                    setInitials(`${data.first_name[0]}${data.last_name ? data.last_name[0] : ''}`.toUpperCase());
                } else {
                    setInitials(user.email.substring(0, 2).toUpperCase());
                }
            } else {
                setInitials('');
            }
        };

        fetchProfile();
    }, [user]);

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    const navClass = ({ isActive }) =>
        `font-body font-semibold tracking-widest uppercase text-xs transition-all duration-300 relative pb-2 ${isActive
            ? 'text-text-dark after:content-[""] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-4 after:h-[1px] after:bg-accent-gold'
            : 'text-text-light hover:text-text-dark'
        }`;

    return (
        <div className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'pt-4 md:pt-6 px-4 md:px-8' : 'pt-0 px-0'}`}>
            <header className={`max-w-[1400px] mx-auto flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-bg-card/90 backdrop-blur-xl shadow-float px-8 py-5 rounded-full border border-border-light' : 'bg-bg-color px-8 md:px-12 py-8 border-b border-border-light'
                }`}>
                <NavLink to="/" className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-text-dark">Aura Lagos</NavLink>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8">
                    <NavLink to="/" className={navClass}>Menu</NavLink>
                    <NavLink to="/story" className={navClass}>Our Story</NavLink>
                    <NavLink to="/reservations" className={navClass}>Reservations</NavLink>
                    <span className="text-sm font-medium text-text-light cursor-not-allowed">Contact</span>
                </nav>

                <div className="flex items-center gap-6">
                    {user ? (
                        <div className="relative group">
                            <NavLink to="/orders" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                                <div className="w-9 h-9 bg-accent-gold text-white rounded-full flex items-center justify-center text-sm font-heading shadow-sm">
                                    {initials}
                                </div>
                            </NavLink>
                            {/* Simple Dropdown on hover */}
                            <div className="absolute right-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <div className="bg-bg-card border border-border-light rounded-xl shadow-float p-2 min-w-[180px] flex flex-col gap-1">
                                    <NavLink to="/orders" className="text-sm font-medium text-text-dark hover:bg-[#f8f8f8] px-4 py-2.5 rounded-lg transition-colors text-left block">
                                        Account & Orders
                                    </NavLink>
                                    <button onClick={handleSignOut} className="text-sm font-medium text-red-600 hover:bg-red-50/50 px-4 py-2.5 rounded-lg transition-colors text-left w-full border-t border-border-light/50 mt-1">
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <NavLink to="/login" className={({ isActive }) => `text-xl transition-colors ${isActive ? 'text-accent-gold' : 'text-text-dark hover:text-accent-gold'}`}>
                            <i className="fa-regular fa-user"></i>
                        </NavLink>
                    )}

                    <div className="hidden md:flex items-center bg-[#F3F3F3] rounded-full px-5 py-2.5">
                        <i className="fa-solid fa-magnifying-glass text-[#A3A3A3] text-sm"></i>
                        <input type="text" placeholder="Search..." className="border-none bg-transparent outline-none ml-3 font-body text-xs tracking-wider uppercase text-text-dark placeholder:text-[#A3A3A3]" />
                    </div>
                </div>
            </header>
        </div>
    );
}

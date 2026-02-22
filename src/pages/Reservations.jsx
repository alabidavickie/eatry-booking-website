import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export default function Reservations() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [isBooked, setIsBooked] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [authWarning, setAuthWarning] = useState(false);

    const [formData, setFormData] = useState({
        date: '',
        time: '',
        guests: '2 People',
        specialRequests: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleBooking = async (e) => {
        e.preventDefault();

        if (!user) {
            setAuthWarning(true);
            return;
        }

        setIsProcessing(true);

        const { error } = await supabase
            .from('reservations')
            .insert({
                user_id: user.id,
                date: formData.date,
                time: formData.time,
                guests: formData.guests,
                status: 'Confirmed',
                special_requests: formData.specialRequests
            });

        if (error) {
            console.error('Error creating reservation:', error);
            setIsProcessing(false);
            return;
        }

        setIsProcessing(false);
        setIsBooked(true);
    };

    if (isBooked) {
        return (
            <div className="container py-12 md:py-24 text-center max-w-[600px] animate-fadeUp px-4">
                <div className="w-24 h-24 bg-[#e8f5e9] text-[#2e7d32] rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-soft">
                    <i className="fa-solid fa-check"></i>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl mb-4 text-text-dark">Reservation Confirmed</h2>
                <p className="text-text-light text-base md:text-lg mb-8 leading-relaxed">
                    We look forward to hosting you! A confirmation email has been sent to your address with the booking details.
                </p>
                <div className="bg-bg-card p-6 rounded-xl border border-border-light shadow-soft inline-block text-left w-full mb-8">
                    <div className="grid grid-cols-2 gap-4 text-sm md:text-base">
                        <div className="text-text-light">Date:</div>
                        <div className="font-semibold text-right text-text-dark">{formData.date}</div>
                        <div className="text-text-light">Time:</div>
                        <div className="font-semibold text-right text-text-dark">{formData.time}</div>
                        <div className="text-text-light">Guests:</div>
                        <div className="font-semibold text-right text-text-dark">{formData.guests}</div>
                        <div className="text-text-light">Location:</div>
                        <div className="font-semibold text-right text-text-dark">Aura Lagos</div>
                    </div>
                </div>
                <button onClick={() => navigate('/orders')} className="btn-primary w-full sm:w-auto px-8 py-4">View My Reservations</button>
            </div>
        );
    }

    return (
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-12 py-24 lg:py-32 pb-32 items-center px-4 md:px-8">
            {/* Reservation Image */}
            <div className="hidden lg:block h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-soft animate-fadeUp">
                <img src="/images/hero_fine_dining_1771689770453.png" alt="Dining Room" className="w-full h-full object-cover" />
            </div>

            {/* Reservation Form */}
            <div className="bg-bg-card p-6 sm:p-8 lg:p-12 rounded-2xl shadow-soft animate-fadeUp lg:delay-100">
                <div className="text-center mb-8 lg:mb-10">
                    <span className="text-accent-gold font-semibold uppercase tracking-widest text-sm mb-2 block">Book a Table</span>
                    <h1 className="font-heading text-3xl sm:text-4xl text-text-dark">Reserve Your Experience</h1>
                </div>

                <form onSubmit={handleBooking}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-text-dark">Date</label>
                            <div className="relative">
                                <i className="fa-regular fa-calendar absolute left-4 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"></i>
                                <input required name="date" value={formData.date} onChange={handleChange} type="date" className="w-full p-3 pl-10 rounded-lg border border-border-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-colors" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-text-dark">Time</label>
                            <div className="relative">
                                <i className="fa-regular fa-clock absolute left-4 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"></i>
                                <select required name="time" value={formData.time} onChange={handleChange} className="w-full p-3 pl-10 rounded-lg border border-border-light focus:border-accent-gold outline-none transition-colors appearance-none bg-white">
                                    <option value="" disabled>Select Time</option>
                                    <option>17:00</option>
                                    <option>18:00</option>
                                    <option>19:00</option>
                                    <option>20:00</option>
                                    <option>21:00</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-semibold mb-2 text-text-dark">Number of Guests</label>
                        <div className="relative">
                            <i className="fa-solid fa-user-group absolute left-4 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"></i>
                            <select required name="guests" value={formData.guests} onChange={handleChange} className="w-full p-3 pl-10 rounded-lg border border-border-light focus:border-accent-gold outline-none transition-colors appearance-none bg-white">
                                <option>2 People</option>
                                <option>3 People</option>
                                <option>4 People</option>
                                <option>5 People</option>
                                <option>6+ People</option>
                            </select>
                        </div>
                    </div>

                    <div className="mb-8">
                        <label className="block text-sm font-semibold mb-2 text-text-dark">Special Requests</label>
                        <textarea
                            name="specialRequests"
                            value={formData.specialRequests}
                            onChange={handleChange}
                            rows="3"
                            placeholder="Anniversary, allergy, seating preference..."
                            className="w-full p-4 rounded-lg border border-border-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-colors font-body resize-y"
                        ></textarea>
                    </div>

                    {authWarning && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100 flex items-center justify-between">
                            <span>Please sign in or create an account to book a table.</span>
                            <button onClick={() => navigate('/login')} className="bg-red-600 text-white px-4 py-2 rounded font-medium shadow-sm hover:bg-red-700 transition-colors">Sign In</button>
                        </div>
                    )}

                    <button disabled={isProcessing} type="submit" className="btn-primary w-full text-base sm:text-lg py-4 tracking-wider disabled:opacity-70 disabled:cursor-not-allowed">
                        {isProcessing ? <><i className="fa-solid fa-circle-notch fa-spin mr-2"></i> Processing...</> : 'CONFIRM RESERVATION'}
                    </button>
                </form>
            </div>
        </div>
    );
}

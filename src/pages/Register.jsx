import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export default function Register() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const { signUp } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { data, error: signUpError } = await signUp({
            email,
            password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName
                }
            }
        });

        if (signUpError) {
            setError(signUpError.message);
            setLoading(false);
            return;
        }

        // Create profile record
        if (data?.user) {
            const { error: profileError } = await supabase
                .from('profiles')
                .insert({
                    id: data.user.id,
                    first_name: firstName,
                    last_name: lastName,
                    phone: phone,
                    updated_at: new Date()
                });

            if (profileError) {
                console.error("Profile creation error:", profileError);
                // We don't necessarily want to block them if profile creation fails,
                // but it's good to log
            }
        }

        setSuccess(true);
        setLoading(false);
    };

    if (success) {
        return (
            <div className="container min-h-[70vh] flex items-center justify-center py-24 px-4">
                <div className="w-full max-w-md bg-bg-card p-12 rounded-2xl shadow-soft border border-border-light text-center animate-fadeUp">
                    <div className="w-20 h-20 bg-[#f8f8f8] rounded-full flex items-center justify-center mx-auto mb-8">
                        <i className="fa-solid fa-envelope-open-text text-3xl text-accent-gold"></i>
                    </div>
                    <h2 className="font-heading text-3xl text-text-dark mb-4">Check Your Email</h2>
                    <p className="text-text-light font-light leading-relaxed mb-8">
                        We've sent a confirmation link to <strong className="text-text-dark font-medium">{email}</strong>. Please click the link to activate your account.
                    </p>
                    <Link to="/login" className="btn-primary w-full inline-block">Return to Login</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container min-h-screen flex items-center justify-center py-24 px-4">
            <div className="w-full max-w-xl bg-bg-card p-10 md:p-14 rounded-2xl shadow-soft border border-border-light animate-fadeUp">
                <div className="text-center mb-10">
                    <span className="uppercase tracking-[0.3em] font-semibold text-accent-gold text-xs mb-4 block">Join Aura Lagos</span>
                    <h1 className="font-heading text-4xl text-text-dark mb-4">Create an Account</h1>
                    <p className="text-text-light font-light">Experience the pinnacle of fine dining with personalized reservations and order tracking.</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-8 text-sm border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark mb-2">First Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark mb-2">Last Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark mb-2">Phone Number</label>
                        <input
                            type="tel"
                            className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+234..."
                        />
                    </div>

                    <div className="w-full h-px bg-border-light my-2"></div>

                    <div>
                        <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark mb-2">Password</label>
                        <input
                            type="password"
                            required
                            minLength="6"
                            className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min. 6 characters"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full mt-6 flex justify-center items-center h-14"
                    >
                        {loading ? <i className="fa-solid fa-circle-notch fa-spin text-lg"></i> : 'Create Account'}
                    </button>
                </form>

                <p className="text-center mt-8 text-sm text-text-light">
                    Already have an account? <Link to="/login" className="text-text-dark font-medium hover:text-accent-gold transition-colors">Sign in here</Link>
                </p>
            </div>
        </div>
    );
}

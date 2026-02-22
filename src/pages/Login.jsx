import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signIn } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { error } = await signIn({ email, password });

        if (error) {
            setError(error.message);
        } else {
            navigate('/orders'); // Redirect to account dashboard
        }

        setLoading(false);
    };

    return (
        <div className="container min-h-[70vh] flex items-center justify-center py-24 px-4">
            <div className="w-full max-w-md bg-bg-card p-10 md:p-14 rounded-2xl shadow-soft border border-border-light animate-fadeUp">
                <div className="text-center mb-10">
                    <h1 className="font-heading text-4xl text-text-dark mb-4">Welcome Back</h1>
                    <p className="text-text-light font-light">Sign in to manage your reservations and view your order history.</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@email.com"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <label className="block text-sm uppercase tracking-wider font-semibold text-text-dark">Password</label>
                            <a href="#" className="text-xs text-text-light hover:text-accent-gold transition-colors">Forgot password?</a>
                        </div>
                        <input
                            type="password"
                            required
                            className="w-full bg-[#f8f8f8] border border-border-light rounded-lg px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full mt-4 flex justify-center items-center h-14"
                    >
                        {loading ? <i className="fa-solid fa-circle-notch fa-spin text-lg"></i> : 'Sign In'}
                    </button>
                </form>

                <p className="text-center mt-8 text-sm text-text-light">
                    Don't have an account? <Link to="/register" className="text-text-dark font-medium hover:text-accent-gold transition-colors">Create one here</Link>
                </p>
            </div>
        </div>
    );
}

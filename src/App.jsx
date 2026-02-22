import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Toast from './components/Toast';
import DishDetail from './pages/DishDetail';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Reservations from './pages/Reservations';
import OurStory from './pages/OurStory';
import Login from './pages/Login';
import Register from './pages/Register';
import CartSidebar from './components/CartSidebar';
import { useEffect } from 'react';

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col relative w-full overflow-x-hidden">
                <Navbar />
                <main className="flex-1 w-full max-w-full">
                    <ScrollToTop />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/dish" element={<DishDetail />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/reservations" element={<Reservations />} />
                        <Route path="/story" element={<OurStory />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Routes>
                    <CartSidebar />
                </main>
                <Toast />
            </div>
        </Router>
    );
}

export default App;

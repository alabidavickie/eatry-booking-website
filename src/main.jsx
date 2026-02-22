import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'
import { CartProvider } from './context/CartContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { registerSW } from 'virtual:pwa-register'

// Register the PWA service worker
const updateSW = registerSW({
    onNeedRefresh() {
        console.log('New content available, refreshing...');
    },
    onOfflineReady() {
        console.log('App is ready for offline use!');
    },
})

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <CartProvider>
                <App />
            </CartProvider>
        </AuthProvider>
    </StrictMode>,
)

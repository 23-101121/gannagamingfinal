import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import ExhibitionPopup from './components/ExhibitionPopup';

import Home from './pages/Home';
import About from './pages/About';
import Tickets from './pages/Tickets';
import Vault from './pages/Vault';
import Venue from './pages/Venue';
import NotFound from './pages/NotFound';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

const Paths = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const loadTimer = setTimeout(() => {
            setIsLoading(false);
            
            const popupCount = parseInt(sessionStorage.getItem('popupCount') || '0');
            
            if (popupCount < 3) {
                setTimeout(() => setShowPopup(true), 1200);
            }
        }, 1800);

        return () => clearTimeout(loadTimer);
    }, []);

    const handleClosePopup = () => {
        setShowPopup(false);
        
        const currentCount = parseInt(sessionStorage.getItem('popupCount') || '0');
        sessionStorage.setItem('popupCount', (currentCount + 1).toString());
    };

    if (isLoading) {
        return <Preloader />;
    }

    return (
        <BrowserRouter>
            <ScrollToTop />
            
            {showPopup && <ExhibitionPopup onClose={handleClosePopup} />}
            
            <Navbar /> 
            
            <main style={{ minHeight: '80vh' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/arena" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/tickets" element={<Tickets />} />
                    <Route path="/vault" element={<Vault />} />
                    <Route path="/venue" element={<Venue />} />
                    
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>

            <Footer />
        </BrowserRouter>
    );
}

export default Paths;
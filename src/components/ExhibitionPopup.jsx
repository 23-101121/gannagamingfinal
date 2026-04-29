import React, { useEffect, useState } from 'react';
import './ExhibitionPopup.css';

const ExhibitionPopup = ({ onClose }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`popup-overlay ${isVisible ? 'active' : ''}`}>
            <div className="popup-card">
                <button className="close-x" onClick={onClose}>&times;</button>
                
                <div className="popup-content">
                    <span className="event-tag">OFFICIAL ANNOUNCEMENT</span>
                    <h2>EEA HUB 2026</h2>
                    <p className="sub-title">THE ULTIMATE GAMING FESTIVAL</p>
                    
                    <div className="date-box">
                        <div className="date-item">
                            <span className="label">START DATE</span>
                            <span className="value">JUNE 15</span>
                        </div>
                        <div className="date-divider"></div>
                        <div className="date-item">
                            <span className="label">END DATE</span>
                            <span className="value">JUNE 20</span>
                        </div>
                    </div>

                    <p className="location-text">📍 CAIRO INTERNATIONAL EXHIBITION CENTER</p>
                    
                    <button className="popup-cta" onClick={onClose}>SECURE TICKETS</button>
                </div>
            </div>
        </div>
    );
};

export default ExhibitionPopup;
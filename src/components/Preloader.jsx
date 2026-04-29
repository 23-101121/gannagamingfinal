import React, { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = () => {
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPercent((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 15); 

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="preloader-screen">
            <div className="preloader-content">
                {/* Visual Glow Effect */}
                <div className="logo-glow"></div>
                
                <h1 className="loader-logo">EEA<span>HUB</span></h1>
                
                <div className="progress-container">
                    <div className="progress-bar" style={{ width: `${percent}%` }}></div>
                </div>

                <div className="loader-info">
                    <span className="scanning">SCANNING NEURAL LINKS...</span>
                    <span className="percentage">{percent}%</span>
                </div>
            </div>
        </div>
    );
};

export default Preloader;
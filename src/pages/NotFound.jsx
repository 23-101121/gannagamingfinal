import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="error-container">
            <div className="error-bg-model">
                <model-viewer 
                    src="anubis_model.glb"
                    autoplay 
                    auto-rotate 
                    camera-controls={false}
                    interaction-prompt="none"
                    shadow-intensity="2"
                    exposure="0.6"
                    disable-zoom
                ></model-viewer>
            </div>

            <div className="error-content">
                <div className="glitch-wrapper">
                    <h1 className="error-code">404</h1>
                </div>
                <div className="error-divider"></div>
                <p className="error-text">PAGE NOT FOUND</p>
                
                <button className="home-neon-btn" onClick={() => navigate('/arena')}>
                    <span className="btn-inner">
                        <span className="btn-text">RETURN HOME</span>
                    </span>
                </button>
            </div>
        </div>
    );
};

export default NotFound;
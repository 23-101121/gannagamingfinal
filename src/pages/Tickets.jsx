import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import './Tickets.css';

const Tickets = () => {
    const [content, setContent] = useState({});
    const [selectedTicket, setSelectedTicket] = useState('pro');

    useEffect(() => {
        const fetchTickets = async () => {
            const { data } = await supabase
                .from('cms_content')
                .select('*')
                .eq('page_name', 'Tickets');
            
            if (data) {
                const map = {};
                data.forEach(item => map[item.content_key] = item.content_value);
                setContent(map);
            }
        };
        fetchTickets();
    }, []);

    const getTotal = () => {
        if (selectedTicket === 'std') return content.standard_price;
        if (selectedTicket === 'pro') return content.pro_price;
        return content.vip_price;
    };

    return (
        <div className="tickets-page">
            <div className="tickets-container">
                <header className="tickets-header">
                    <span className="official-tag">OFFICIAL REGISTRATION</span>
                    <h1 className="main-title">{content.title}</h1>
                    <p className="date-text">{content.date}</p>
                    <p className="hero-desc">{content.desc}</p>
                </header>

                <div className="features-wrapper">
                    <div className="feature-item">
                        <div className="feature-text">
                            <p>{content.f1?.split(':')[0]}</p>
                            <span>{content.f1?.split(':')[1]}</span>
                        </div>
                    </div>
                    <div className="feature-item">
                        <div className="feature-text">
                            <p>{content.f2?.split(':')[0]}</p>
                            <span>{content.f2?.split(':')[1]}</span>
                        </div>
                    </div>
                </div>

                <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
                    <h2 className="form-title">Registration Form</h2>
                    
                    <label className="input-label">SELECT TICKET TYPE *</label>
                    <div className="ticket-options">
                        <div className={`option ${selectedTicket === 'std' ? 'active' : ''}`} onClick={() => setSelectedTicket('std')}>
                            <div className="option-info">
                                <h4>{content.standard_title}</h4>
                                <p>3-Day General Admission</p>
                            </div>
                            <span className="price-tag">{content.standard_price}</span>
                        </div>

                        <div className={`option ${selectedTicket === 'pro' ? 'active' : ''}`} onClick={() => setSelectedTicket('pro')}>
                            <div className="option-info">
                                <h4>{content.pro_title} <span className="popular-badge">POPULAR</span></h4>
                                <p>Priority Access + VIP Lounge</p>
                            </div>
                            <span className="price-tag">{content.pro_price}</span>
                        </div>

                        <div className={`option ${selectedTicket === 'vip' ? 'active' : ''}`} onClick={() => setSelectedTicket('vip')}>
                            <div className="option-info">
                                <h4>{content.vip_title}</h4>
                                <p>All-Access + Premium Benefits</p>
                            </div>
                            <span className="price-tag">{content.vip_price}</span>
                        </div>
                    </div>

                    <div className="input-row">
                        <div className="field">
                            <label>FIRST NAME *</label>
                            <input type="text" placeholder="Enter first name" required />
                        </div>
                        <div className="field">
                            <label>LAST NAME *</label>
                            <input type="text" placeholder="Enter last name" required />
                        </div>
                    </div>

                    <div className="field">
                        <label>EMAIL ADDRESS *</label>
                        <input type="email" placeholder="your.email@example.com" required />
                    </div>

                    <div className="field">
                        <label>PHONE NUMBER *</label>
                        <input type="text" placeholder="+20 XXX XXX XXXX" required />
                    </div>

                    <div className="total-section">
                        <span>TOTAL AMOUNT</span>
                        <span className="total-price">{getTotal()}</span>
                    </div>

                    <button type="submit" className="payment-submit-btn">
                        PROCEED TO PAYMENT
                    </button>
                    <p className="terms-text">By clicking above, you agree to our Terms of Service and Privacy Policy.</p>
                </form>
            </div>
        </div>
    );
};

export default Tickets;
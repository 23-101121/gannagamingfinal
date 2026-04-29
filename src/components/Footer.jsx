import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import './Footer.css';

const Footer = () => {
    const [footerData, setFooterData] = useState({});

    useEffect(() => {
        const fetchFooter = async () => {
            const { data } = await supabase
                .from('cms_content')
                .select('*')
                .eq('page_name', 'Global')
                .eq('section_name', 'Footer');

            if (data) {
                const map = {};
                data.forEach(item => map[item.content_key] = item.content_value);
                setFooterData(map);
            }
        };
        fetchFooter();
    }, []);

    return (
        <footer className="footer">
            <div className="footer-grid">
                <div className="footer-col">
                    <h2 className="footer-logo">EEA<span>HUB</span></h2>
                    <p className="footer-desc">{footerData.desc}</p>
                </div>
                
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <a href="/">Home</a>
                    <a href="/armory">Armory</a>
                </div>

                <div className="footer-col">
                    <h4>Contact</h4>
                    <p>{footerData.contact_location}</p>
                    <p>{footerData.contact_email}</p>
                   
                </div>
            </div>
            <div className="footer-bottom">
                <p>{footerData.copyright}</p>
            </div>
        </footer>
    );
};

export default Footer;
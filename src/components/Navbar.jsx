import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../supabase';
import './Navbar.css';

const Navbar = () => {
    const [navData, setNavData] = useState({});
    const location = useLocation(); 
    const isTicketPage = location.pathname === '/tickets';

    useEffect(() => {
        const fetchNav = async () => {
            const { data } = await supabase
                .from('cms_content')
                .select('*')
                .eq('page_name', 'Global')
                .eq('section_name', 'Navbar');
            
            const map = {};
            data?.forEach(item => map[item.content_key] = item.content_value);
            setNavData(map);
        };
        fetchNav();
    }, []);

    return (
        <nav className="main-nav">
            <div className="nav-logo">
                <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                    EEA<span>HUB</span>
                </Link>
            </div>

            {!isTicketPage ? (
                <>
                    <div className="nav-links">
                        <Link to="/arena">{navData.link_arena || 'ARENA'}</Link>
                        <Link to="/venue">{navData.link_venue || 'VENUE'}</Link>
                        <Link to="/about">{navData.link_about || 'ABOUT'}</Link>
                        <Link to="/vault">{navData.link_vault || 'VAULT'}</Link>
                    </div>
                    <div className="nav-auth">
                        <button className="login-btn">LOGIN</button>
                    </div>
                </>
            ) : (
                <div className="nav-auth">
                    <Link to="/arena" className="back-home-btn">Back Home</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
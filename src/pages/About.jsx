import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import './About.css';

const About = () => {
    const [content, setContent] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAboutData = async () => {
            const { data } = await supabase
                .from('cms_content')
                .select('*')
                .eq('page_name', 'About');

            if (data) {
                const map = {};
                data.forEach(item => {
                    map[item.content_key] = {
                        text: item.content_value,
                        link: item.image_link
                    };
                });
                setContent(map);
            }
            setLoading(false);
        };
        fetchAboutData();
    }, []);

    if (loading) return <div className="loading-screen">INITIALIZING...</div>;

    return (
        <div className="about-container">
            <header 
                className="about-hero" 
                style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), #020202), url(${content.hero_bg?.link})` }}
            >
                <div className="about-hero-inner">
                    <p className="top-tag">EGYPT</p>
                    <h1>ENTERTAINMENT & <span>AMUSEMENT HUB</span></h1>
                    <p className="hero-desc">{content.sub_title?.text}</p>
                    <div className="hero-meta">
                        <span>📅 OCT 15-17, 2026</span>
                        <span>📍 CAIRO, EGYPT</span>
                    </div>
                </div>
            </header>

            <section className="pillars-section">
                <h2 className="sectionheader">THE THREE <span>PILLARS</span></h2>
                <p className="pillar-sub">What makes EEA HUB unique</p>
                
                <div className="pillars-list">
                    {[1, 2, 3].map((num) => (
                        <div className={`pillar-item ${num % 2 === 0 ? 'rev' : ''}`} key={num}>
                            <div className="pillar-img-box">
                                <img src={content[`p${num}_desc`]?.link} alt="Pillar" />
                                <div className="pillar-num-overlay">0{num}</div>
                            </div>
                            <div className="pillar-info">
                                <h3>{content[`p${num}_title`]?.text}</h3>
                                <p>{content[`p${num}_desc`]?.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="galaxy-section">
                <h2 className="section_header">THE GALAXY OF <span>GAMING ICONS</span></h2>
                <p className="galaxy-desc">{content.icons_sub?.text}</p>
                
                <div className="icons-grid">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div className="icon-card" key={i}>
                            <div className="player-circle">
                                <img src={content[`p${i}_name`]?.link} alt="Player" />
                                <span className="rank-badge">PRO</span>
                            </div>
                            <h4>{content[`p${i}_name`]?.text}</h4>
                            <p className="player-role">{content[`p${i}_role`]?.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
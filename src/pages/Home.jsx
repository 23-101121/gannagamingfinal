import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Link } from 'react-router-dom';
import './Home.css';
import './Global.css';

const Home = () => {
    const [content, setContent] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            const { data, error } = await supabase
                .from('cms_content')
                .select('*')
                .or('page_name.eq.Home,page_name.eq.Global');

            if (!error && data) {
                const contentMap = {};
                data.forEach(item => {
                    contentMap[item.content_key] = {
                        text: item.content_value,
                        link: item.image_link
                    };
                });
                setContent(contentMap);
            }
            setLoading(false);
        };
        fetchContent();
    }, []);

    if (loading) return <div className="loader">INITIALIZING ARENA...</div>;

    const countdownParts = content.countdown_text?.text?.split(' ') || ["000", "DAYS", "00", "HOURS"];

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-title-container">
                    <h1 className="hero-title">EEA<span>HUB</span></h1>
                </div>

                <div className="model-wrapper">
                    <model-viewer 
                        src={content.model_3d?.link} 
                        auto-rotate camera-controls 
                        shadow-intensity="1" 
                        style={{ width: '100%', height: '100%' }}>
                    </model-viewer>
                </div>

                {/* NEW COUNTDOWN CONTAINER */}
                <div className="countdown-grid">
                    <div className="count-box">
                        <span className="count-num">{countdownParts[0]}</span>
                        <span className="count-label">DAYS</span>
                    </div>
                    <div className="count-box">
                        <span className="count-num">{countdownParts[2]}</span>
                        <span className="count-label">HOURS</span>
                    </div>
                    <div className="count-box">
                        <span className="count-num">05</span>
                        <span className="count-label">MINUTES</span>
                    </div>
                    <div className="count-box">
                        <span className="count-num">15</span>
                        <span className="count-label">SECONDS</span>
                    </div>
                </div>

               <Link to="/tickets">
    <button className="neon-cta-btn">
        {content.cta_button?.text || "GET YOUR TICKETS"}
    </button>
</Link>
            </section>

         
            <section className="highlights-section">
                <h2 className="sectionheader">{content.header?.text}</h2>
                <div className="highlight-card" style={{ backgroundImage: `url(${content.esports_title?.link})` }}>
                    <div className="card-content">
                        <h3>{content.esports_title?.text}</h3>
                        <p>{content.esports_desc?.text}</p>
                    </div>
                </div>
                <div className="highlight-card" style={{ backgroundImage: `url(${content.fgc_title?.link})` }}>
                    <div className="card-content">
                        <h3>{content.fgc_title?.text}</h3>
                        <p>{content.fgc_desc?.text}</p>
                    </div>
                </div>
            </section>

            <section className="scrolling-text-container">
                <div className="marquee">
                    <span>{content.title?.text} &nbsp; PLAY. WIN. CLAIM YOUR GOLD. &nbsp; </span>
                </div>
            </section>

            <section className="arena-staggered-section">
                <div className="arena-row">
                    <div className="stagger-card left-tilt">
                        <div className="img-wrap">
                            <span className="badge">LIVE SOON</span>
                            <img src={content.game_1?.link} alt="Game 1" />
                        </div>
                        <div className="stagger-info">
                            <h4>{content.game_1?.text}</h4>
                            <p>12 teams</p>
                            <a href="#">SEE MORE ❯</a>
                        </div>
                    </div>
                </div>

                <div className="arena-row reverse">
                    <div className="stagger-card right-tilt">
                        <div className="img-wrap">
                            <span className="badge">LIVE SOON</span>
                            <img src={content.game_2?.link} alt="Game 2" />
                        </div>
                        <div className="stagger-info">
                            <h4>{content.game_2?.text}</h4>
                            <p>16 teams</p>
                            <a href="#">SEE MORE ❯</a>
                        </div>
                    </div>
                </div>

                <div className="arena-row center">
                    <div className="stagger-card center-flat">
                        <div className="img-wrap large">
                            <span className="badge">LIVE SOON</span>
                            <img src={content.game_3?.link || content.fgc_title?.link} alt="Game 3" />
                        </div>
                        <div className="stagger-info center-text">
                            <h4>VALORANT MASTERS</h4>
                            <p>8 teams</p>
                            <a href="#">SEE MORE ❯</a>
                        </div>
                    </div>
                </div>
            </section>

        
        </div>
    );
};

export default Home;
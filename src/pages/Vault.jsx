import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import './Vault.css';

const Vault = () => {
    const [content, setContent] = useState({});
    const [isClaiming, setIsClaiming] = useState(false);
    const [scrollCount, setScrollCount] = useState(0);

    useEffect(() => {
        const fetchVault = async () => {
            const { data } = await supabase.from('cms_content').select('*').eq('page_name', 'Vault');
            if (data) {
                const map = {};
                data.forEach(item => map[item.content_key] = { text: item.content_value, link: item.image_link });
                setContent(map);
            }
        };
        fetchVault();

        const handleScroll = () => {
            const count = Math.min(Math.floor(window.scrollY / 300), 6);
            setScrollCount(count);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const triggerClaim = () => {
        setIsClaiming(true);
        setTimeout(() => setIsClaiming(false), 2000);
    };

    return (
        <div className="vault-page">
            {[...Array(scrollCount)].map((_, i) => (
                <div key={i} className={`bg-coin coin-spot-${i}`}>
                    <model-viewer src={content.coin_model_url?.link} autoplay rotation-per-second="30deg" />
                </div>
            ))}

            {isClaiming && (
                <div className="claim-overlay">
                    <div className="pop-anim">
                        <model-viewer src={content.coin_model_url?.link} autoplay auto-rotate />
                        <h2 className="neon-text">REWARD UNLOCKED!</h2>
                    </div>
                </div>
            )}

            <div className="vault-wrapper">
                <header className="vault-header">
                    <div className="badge-vault">SECURE TREASURY</div>
                    <h1>YOUR <span>TREASURY</span></h1>
                    <p>{content.subtitle?.text}</p>
                </header>

                <section className="main-balance-card">
                    <div className="balance-info">
                        <span className="label">TOTAL BALANCE</span>
                        <h2 className="coin-amount">{content.total_balance?.text}</h2>
                        <span className="unit">GG COINS</span>
                    </div>
                    <div className="main-3d-model">
                        <model-viewer src={content.coin_model_url?.link} auto-rotate camera-controls shadow-intensity="1" />
                    </div>
                </section>

                <section className="loot-gallery">
                    <h3 className="section-title">💎 LOOT GALLERY</h3>
                    {['item_1', 'item_2', 'item_3', 'item_4'].map((key, i) => (
                        <div className="loot-row" key={i}>
                            <img src={content[`${key}_name`]?.link} alt="loot" />
                            <div className="loot-meta">
                                <h4>{content[`${key}_name`]?.text}</h4>
                                <p>💰 {content[`${key}_cost`]?.text}</p>
                            </div>
                            <button className="btn-claim" onClick={triggerClaim}>CLAIM</button>
                        </div>
                    ))}
                </section>

                <section className="earn-section">
                    <div className="earn-header">
                        <div className="earn-icon">📈</div>
                        <h3>EARN MORE COINS</h3>
                    </div>
                    <div className="earn-grid">
                        <div className="earn-card"><p className="val">{content.task_1?.text}</p></div>
                        <div className="earn-card"><p className="val">{content.task_2?.text}</p></div>
                        <div className="earn-card"><p className="val">{content.task_3?.text}</p></div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Vault;
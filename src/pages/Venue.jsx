import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import './Venue.css';

const Venue = () => {
    const [content, setContent] = useState({});
    const [searchTerm, setSearchTerm] = useState("");
    const [halls, setHalls] = useState([]);

    useEffect(() => {
        const fetchVenueData = async () => {
            const { data } = await supabase
                .from('cms_content')
                .select('*')
                .eq('page_name', 'Venue');

            if (data) {
                const map = {};
                const hallList = [];
                data.forEach(item => {
                    map[item.content_key] = { text: item.content_value, color: item.image_link };
                    if (item.section_name === 'Halls') {
                        hallList.push({ id: item.content_key, name: item.content_value, color: item.image_link });
                    }
                });
                setContent(map);
                setHalls(hallList);
            }
        };
        fetchVenueData();
    }, []);

    const filteredHalls = halls.filter(hall => 
        hall.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="venue-page">
            <header className="venue-header">
                <h1>{content.title?.text || 'VENUE MAP'}</h1>
                <p>{content.subtitle?.text || 'Navigate the exhibition center'}</p>
            </header>

            <div className="venue-container">
                <section className="search-section">
                    <label> {content.label?.text || 'SEARCH BOOTHS'}</label>
                    <input 
                        type="text" 
                        placeholder={content.placeholder?.text || "Search for booths..."}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </section>

                <section className="legend-section">
                    <h3>Map Legend</h3>
                    <div className="legend-grid">
                        {halls.map(hall => (
                            <div className="legend-item" key={hall.id}>
                                <span className="dot" style={{ backgroundColor: hall.color }}></span>
                                {hall.name}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="map-area">
                    <h3>{content.location_main?.text || 'Cairo International Exhibition Center'}</h3>
                    <div className="map-grid">
                        {halls.map(hall => (
                            <div 
                                key={hall.id} 
                                className={`map-block ${hall.id} ${searchTerm && !hall.name.toLowerCase().includes(searchTerm.toLowerCase()) ? 'dimmed' : ''}`}
                                style={{ borderColor: hall.color, backgroundColor: `${hall.color}15` }}
                            >
                                <div className="pin" style={{ color: hall.color }}>📍</div>
                                <p style={{ color: hall.color }}>{hall.name}</p>
                            </div>
                        ))}
                    </div>
                    <p className="entrance-tag">{content.entrance_label?.text || 'Main Entrance ↓'}</p>
                </section>
            </div>
        </div>
    );
};

export default Venue;
import React from "react";
import "../Styles/HomeContent.css";

function HomepageParticleDecoration() {
    return (
        <div className="homepage-image-container">
            <div className="homepage-image-wrapper">
                <div className="glow"></div>
                <div className="particles">
                    <div className="rotate">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div className="angle" key={i}>
                                <div className="size">
                                    <div className="position">
                                        <div className="pulse">
                                            <div className="particle"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomepageParticleDecoration;

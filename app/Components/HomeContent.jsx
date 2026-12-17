import React from "react";
import INFO from "../Data/user";
import "../Styles/HomeContent.css";
import HomepageParticleDecoration from "./HomepageParticleDecoration";

// Toma el texto de user.js y lo presenta en la portada.
function HomeContent() {


    return (
        <>

            <div className="home-container">
                <div className="homepage-first-area ">
                    {/* Presentación escrita a la izquierda y decoración a la derecha. */}
                    <div className="homepage-first-area-left-side  ">
                        <div className="title homepage-title">
                            {INFO.homepage.title}
                        </div>

                        <div className="subtitle homepage-subtitle">
                            {INFO.homepage.description}
                        </div>
                    </div>

                    <div className="homepage-first-area-right-side ">
                        <HomepageParticleDecoration />
                    </div>
                </div>
            </div>
        </>
    );
}

export default HomeContent;
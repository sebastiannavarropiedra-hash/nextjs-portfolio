import React from "react";
import Image from "next/image";
import INFO from "../Data/user";
import "../Styles/AboutmeContent.css";

// Muestra los datos personales, la experiencia y los estudios.
function AboutmeContent() {
    return (
        <>
            {/* Primera parte: descripción personal y foto. */}
            <div className="AboutmeContentContainerone row">
                <div className="Aboutmefirstarea col-md-5">
                    <div className="AboutmeTitle">
                        {INFO.about.title}
                    </div>

                    <div className="AboutmeDescription">
                        {INFO.about.description}
                    </div>
                </div>
                <div className="AboutmeSecondarea col-md-5">
                    <div className="AboutmeImageContainer">
                        <div className="AboutmeImageWrapper">
                            <Image src={INFO.about.selfie} alt="Portrait of Sebastian" className="AboutmeImage" />
                        </div>
                    </div>
                </div>



            </div>

            {/* La experiencia se toma del arreglo INFO.experience. */}
            <div className="AboutmeContentContainertwo row">
                <div className="AboutmeThirdarea col">
                    <div className="Aboutmeskillsleft">Experience</div>
                </div>

                <div className="AboutmeFourtharea col">
                    <div className="Aboutmeskillsright">
                        <div className="experience-list">
                            <ul className="list-group list-group-numbered ">
                                <li className="experience-item row">

                                    <div className="experience-left col">

                                        <h3>
                                            {INFO.experience[0].company}
                                            <span> {INFO.experience[0].title}</span>
                                        </h3>

                                        <p>
                                            {INFO.experience[0].description}
                                        </p>

                                    </div>

                                    <div className="experience-date col">
                                        {INFO.experience[0].duration}
                                    </div>

                                </li>

                                <li className="experience-item row">

                                    <div className="experience-left col">

                                        <h3>
                                            {INFO.experience[1].company}
                                            <span> {INFO.experience[1].title}</span>
                                        </h3>

                                        <p>
                                            {INFO.experience[1].description}
                                        </p>

                                    </div>

                                    <div className="experience-date col">
                                        {INFO.experience[1].duration}
                                    </div>

                                </li>

                                <li className="experience-item row">

                                    <div className="experience-left col">

                                        <h3>
                                            {INFO.experience[2].company}
                                            <span> {INFO.experience[2].title}</span>
                                        </h3>

                                        <p>
                                            {INFO.experience[2].description}
                                        </p>

                                    </div>

                                    <div className="experience-date col">
                                        {INFO.experience[2].duration}
                                    </div>

                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

            {/* Los estudios se repiten desde INFO.education para no duplicar el HTML. */}
            <div className="AboutmeContentContainerThree row">
                <div className="AboutmeThirdarea col">
                    <div className="Aboutmeskillsleft">Education</div>
                </div>

                <div className="AboutmeFourtharea col">
                    <div className="Aboutmeskillsright education-list">
                        <ul className="list-group">
                            {INFO.education.map((item, index) => (
                                <li className="education-item row" key={index}>

                                    <div className="education-left col"><h3><strong>{item.degree}</strong></h3><p>{item.institution}</p></div>
                                    {item.duration && <div className="education-date col">{item.duration}</div>}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

        </>
    );
}

export default AboutmeContent;
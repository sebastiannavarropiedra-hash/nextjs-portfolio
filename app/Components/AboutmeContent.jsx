import React from "react";
import Image from "next/image";
import INFO from "../Data/user";
import "../Styles/AboutmeContent.css";

function AboutmeContent() {
    return (
        <main className="profile-content">
            <section className="profile-intro" aria-labelledby="profile-title">
                <div className="profile-intro-copy">
                    <p className="profile-eyebrow">{INFO.about.subtitle}</p>
                    <h1 id="profile-title">{INFO.about.title}</h1>
                    <p className="profile-summary">{INFO.about.description}</p>
                    <p className="profile-location">{INFO.about.location}</p>
                </div>

                <div className="profile-portrait">
                    <Image
                        src={INFO.about.selfie}
                        alt="Portrait of Sebastian Navarro"
                        className="profile-portrait-image"
                    />
                </div>
            </section>

            <section className="profile-section" aria-labelledby="profile-skills-title">
                <div className="profile-section-heading">
                    <p className="profile-eyebrow">Technical toolkit</p>
                    <h2 id="profile-skills-title">Skills</h2>
                </div>

                <div className="profile-skill-grid">
                    {INFO.skills.map((group) => (
                        <article className="profile-skill-card" key={group.category}>
                            <h3>{group.category}</h3>
                            <ul className="profile-skill-list">
                                {group.items.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <section className="profile-section" aria-labelledby="profile-experience-title">
                <div className="profile-section-heading">
                    <p className="profile-eyebrow">Career history</p>
                    <h2 id="profile-experience-title">Experience</h2>
                </div>

                <ol className="profile-timeline">
                    {INFO.experience.map((role) => (
                        <li className="profile-timeline-item" key={`${role.company}-${role.duration}`}>
                            <article className="profile-experience-card">
                                <div className="profile-role-heading">
                                    <div>
                                        <p className="profile-company">{role.company}</p>
                                        <h3>{role.title}</h3>
                                    </div>
                                    <p className="profile-duration">{role.duration}</p>
                                </div>

                                <p className="profile-role-description">{role.description}</p>

                                {role.highlights.length > 0 && (
                                    <ul className="profile-achievements">
                                        {role.highlights.map((highlight) => (
                                            <li key={highlight}>{highlight}</li>
                                        ))}
                                    </ul>
                                )}
                            </article>
                        </li>
                    ))}
                </ol>
            </section>

            <div className="profile-details-grid">
                <section className="profile-section" aria-labelledby="profile-education-title">
                    <div className="profile-section-heading">
                        <p className="profile-eyebrow">Learning</p>
                        <h2 id="profile-education-title">Education</h2>
                    </div>

                    <ul className="profile-education-list">
                        {INFO.education.map((item) => (
                            <li className="profile-education-item" key={`${item.degree}-${item.institution}`}>
                                <h3>{item.degree}</h3>
                                <p>{item.institution}</p>
                                <p className="profile-duration">{item.duration}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="profile-section" aria-labelledby="profile-languages-title">
                    <div className="profile-section-heading">
                        <p className="profile-eyebrow">Communication</p>
                        <h2 id="profile-languages-title">Languages</h2>
                    </div>

                    <ul className="profile-language-list">
                        {INFO.languages.map((language) => (
                            <li className="profile-language-item" key={language.name}>
                                <span>{language.name}</span>
                                <span>{language.proficiency}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
}

export default AboutmeContent;

import React from "react";
import Image from "next/image";
import Link from "next/link";
import "../Styles/ProjectsContent.css";
import INFO from "../Data/user";

function ProjectsContent() {
  return (
    <main className="projects-content">
      <header className="projects-heading">
        <h1>Selected Projects</h1>
        <p>
          A selection of applications I have built, the ideas behind them, and
          the tools used to bring them to life.
        </p>
      </header>

      <section className="project-grid" aria-label="Portfolio projects">
        {/* Add future cards by adding entries to INFO.projects. */}
        {INFO.projects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <Image
              className="project-card-image"
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={675}
              sizes="(max-width: 600px) calc(100vw - 2rem), (max-width: 900px) calc(50vw - 2rem), 33vw"
              preload={index === 0}
              unoptimized
            />
            <h2>{project.title}</h2>
            <div className="project-card-details">
              <p>{project.description}</p>
              <ul
                className="project-technologies"
                aria-label="Technologies used"
              >
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
            <footer className="project-card-actions">
              <Link
                className="project-link project-link-primary"
                href={project.demoHref}
              >
                Live demo
              </Link>
              <a
                className="project-link"
                href={project.repositoryHref}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </footer>
          </article>
        ))}
      </section>
    </main>
  );
}

export default ProjectsContent;

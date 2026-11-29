"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../context/language-context";

const projects = [
  { id: "01", category: "MUSIC & CULTURE", type: "Documentary / Music", image: "/projects/project-01.jpg", fallback: "#34233b" },
  { id: "02", category: "DANCE & MOVEMENT", type: "Dance / Performance", image: "/projects/project-02.jpg", fallback: "#263544" },
  { id: "03", category: "SOCIETY & CULTURE", type: "Documentary / Society", image: "/projects/project-03.jpg", fallback: "#40302c" },
  { id: "04", category: "LIVE PERFORMANCE", type: "Live / Music", image: "/projects/project-04.jpg", fallback: "#3a2837" },
  { id: "05", category: "ART & CREATIVITY", type: "Arts / Culture", image: "/projects/project-05.jpg", fallback: "#303849" },
  { id: "06", category: "INTERNATIONAL STORIES", type: "Film / Documentary", image: "/projects/project-06.jpg", fallback: "#443329" },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);

  const moveCarousel = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + projects.length) % projects.length
    );
  };

  return (
    <div className="experience-layout">
      {/* Kept the intro-panel, but removed the logo image from inside it */}
      <section className="intro-panel" id="home">
        
        <p className="hero-tagline">STORIES THAT MOVE CULTURE</p>

        <div className="intro-copy" id="about">
          <p>
            <strong>SIGNED MEDIA was founded in 2008.</strong>{" "}
            With its artistic high-end productions of music and culture,
            as well as socio-political documentary series, shows, televised
            concerts, ballets, and dance battles, it has established itself
            in the German-speaking realm (Germany, Austria, Switzerland)
            and France as one of the preferred partners for public-sector
            clients of German and German/French broadcasters ZDF, SWR, NDR,
            WDR and ARTE.
          </p>

          <p>
            Since its formation, SIGNED has established itself in Germany
            and France as a leader in the field of factual tv programmes
            and documentary films about music and dance – from rap to
            classical, from breakdance to ballet, from underground to fine art.
          </p>
        </div>
      </section>

      <section
        className="projects-panel"
        id="projects"
        aria-label="Selected projects"
      >
        <div className="projects-heading">
          <h2>SELECTED PROJECTS</h2>
          <span>EXPLORE OUR WORK</span>
        </div>

        <div className="carousel-row">
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Previous project"
            onClick={() => moveCarousel(-1)}
          >
            <ChevronLeft size={25} strokeWidth={1.7} />
          </button>

          <div className="project-stage" aria-live="polite">
            {[-1, 0, 1].map((offset) => {
              const index =
                (activeIndex + offset + projects.length) % projects.length;
              const project = projects[index];
              const isActive = offset === 0;

              return (
                <motion.article
                  key={project.id}
                  className={`project-card ${isActive ? "project-card--active" : ""}`}
                  role="group"
                  aria-label={`${project.category}, project ${project.id}`}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0.55,
                    scale: isActive ? 1 : 0.88,
                    y: isActive ? 0 : 12,
                    filter: isActive ? "blur(0px)" : "blur(2.5px)",
                  }}
                  transition={{ type: "spring", stiffness: 145, damping: 23 }}
                  style={{ zIndex: isActive ? 2 : 1 }}
                >
                  <div
                    className="project-card__image"
                    style={{
                      backgroundImage: `url("${project.image}")`,
                      backgroundColor: project.fallback,
                    }}
                  />
                  <div className="project-card__shade" />
                  <div className="project-card__content">
                    <span className="project-card__number">
                      PROJECT {project.id}
                    </span>
                    <h3>{project.category}</h3>
                    <p>{project.type}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-arrow"
            aria-label="Next project"
            onClick={() => moveCarousel(1)}
          >
            <ChevronRight size={25} strokeWidth={1.7} />
          </button>
        </div>

        <div className="carousel-footer">
          <span className="carousel-counter">
            {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </section>
    </div>
  );
}
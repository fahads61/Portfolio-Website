"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/projects";

export default function Projects() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const isModalOpen = selectedProjectIndex !== null;

  // Filter projects by category
  const fullstackProjects = projects.filter((p) => p.category === "fullstack");
  const ecommerceProjects = projects.filter((p) => p.category === "ecommerce");

  // Modal control functions
  const openModal = (index: number) => {
    setSelectedProjectIndex(index);
  };

  const closeModal = () => {
    setSelectedProjectIndex(null);
  };

  const nextProject = () => {
    if (selectedProjectIndex !== null) {
      const nextIndex = (selectedProjectIndex + 1) % projects.length;
      setSelectedProjectIndex(nextIndex);
    }
  };

  const previousProject = () => {
    if (selectedProjectIndex !== null) {
      const prevIndex = (selectedProjectIndex - 1 + projects.length) % projects.length;
      setSelectedProjectIndex(prevIndex);
    }
  };

  return (
    <section className="py-24 px-12 bg-cream relative overflow-hidden max-md:px-8 max-md:py-16" id="works">
      {/* Warm gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[5%] left-[10%] w-[500px] h-[500px] bg-gradient-radial from-[#FFE4B5] via-[#FFF5E6] to-transparent opacity-40 blur-[80px]" />
        <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] bg-gradient-radial from-[#FFDAB9] via-[#FFF0DC] to-transparent opacity-30 blur-[60px]" />

        {/* Bottom subtle orange/yellow glow - left */}
        <div className="absolute bottom-[8%] left-[15%] w-[450px] h-[400px] bg-gradient-radial from-[#FFD93D] via-[#FFE4B5] to-transparent opacity-38 blur-[75px] max-md:w-[300px] max-md:h-[300px] max-md:left-[5%]" />

        {/* Bottom subtle orange/yellow glow - right */}
        <div className="absolute bottom-[8%] right-[15%] w-[500px] h-[450px] bg-gradient-radial from-[#FFA500] via-[#FFDAB9] to-transparent opacity-42 blur-[80px] max-md:w-[320px] max-md:h-[320px] max-md:right-[5%]" />

        {/* Bottom center subtle warm glow */}
        <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 w-[550px] h-[500px] bg-gradient-radial from-[#FFCC80]/50 via-[#FFF5E6]/40 to-transparent opacity-45 blur-[85px] max-md:w-[350px] max-md:h-[350px]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left side */}
        <div className="absolute top-[8%] left-[5%] w-14 h-14 border-2 border-[#ED8936]/15 rounded-full animate-float max-md:hidden" />
        <div className="absolute top-[30%] left-[8%] w-12 h-12 bg-[#FFD93D]/10 rounded-lg rotate-45 animate-float-slow max-md:hidden" />
        <div className="absolute top-[55%] left-[3%] w-8 h-8 bg-[#FFDAB9]/15 rounded-full animate-pulse-soft max-md:hidden" />
        <div className="absolute bottom-[15%] left-[12%] w-14 h-14 border border-[#FFD93D]/15 rounded-lg rotate-12 animate-drift max-md:hidden" />
        <div className="absolute bottom-[40%] left-[6%] w-6 h-6 border-2 border-[#ED8936]/10 rounded-full animate-float-reverse max-md:hidden" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[75%] left-[4%] w-5 h-5 bg-[#FFD93D]/15 rounded-lg rotate-12 animate-float max-md:hidden" style={{ animationDelay: '2s' }} />

        {/* Right side */}
        <div className="absolute top-[10%] right-[15%] w-20 h-20 border-2 border-[#ED8936]/15 rounded-full animate-float max-md:hidden" />
        <div className="absolute top-[25%] right-[5%] w-10 h-10 bg-[#ED8936]/10 rounded-lg rotate-45 animate-float-slow max-md:hidden" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-[30%] right-[10%] w-8 h-8 bg-[#ED8936]/10 rounded-full animate-float-reverse max-md:hidden" />
        <div className="absolute top-[50%] right-[3%] w-6 h-6 bg-[#FFDAB9]/20 rounded-full animate-pulse-soft max-md:hidden" />
        <div className="absolute top-[70%] right-[8%] w-12 h-12 border border-[#FFD93D]/10 rounded-full animate-drift max-md:hidden" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[10%] right-[6%] w-7 h-7 bg-[#ED8936]/15 rounded-lg rotate-12 animate-float max-md:hidden" style={{ animationDelay: '3s' }} />

        {/* Center scattered */}
        <div className="absolute top-[20%] left-[40%] w-4 h-4 bg-[#FFD93D]/10 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-[45%] right-[35%] w-5 h-5 border border-[#ED8936]/10 rounded-full animate-float max-md:hidden" style={{ animationDelay: '1.8s' }} />
        <div className="absolute bottom-[25%] left-[45%] w-6 h-6 bg-[#FFDAB9]/10 rounded-lg rotate-45 animate-drift max-md:hidden" style={{ animationDelay: '3.5s' }} />
        <div className="absolute top-[85%] right-[40%] w-4 h-4 border-2 border-[#FFD93D]/15 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '4s' }} />
      </div>

      <h2 className="text-5xl font-bold text-center tracking-wide mb-20 text-dark max-md:text-4xl relative">
        RECENT PROJECTS
      </h2>

      {/* React Next and Full Stack Category */}
      <div className="mb-20 max-md:mb-16 relative">
        {/* Category gradient background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[8%] w-[400px] h-[350px] bg-gradient-radial from-[#FFD93D] via-[#FFE4B5] to-transparent opacity-35 blur-[70px] max-md:w-[280px] max-md:h-[280px] max-md:left-[3%]" />
          <div className="absolute top-[15%] right-[8%] w-[450px] h-[400px] bg-gradient-radial from-[#FFA500] via-[#FFDAB9] to-transparent opacity-38 blur-[75px] max-md:w-[300px] max-md:h-[300px] max-md:right-[3%]" />
          <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[450px] bg-gradient-radial from-[#FFCC80]/48 via-[#FFF5E6]/38 to-transparent opacity-40 blur-[80px] max-md:w-[320px] max-md:h-[320px]" />
        </div>

        <h3 className="flex items-center gap-5 mb-10 pb-4 border-b-2 border-dark max-md:flex-col max-md:items-start max-md:gap-2 relative">
          <span className="text-[42px] font-semibold text-dark leading-none max-md:text-[32px]">
            01
          </span>
          <span className="text-[28px] font-semibold text-dark tracking-wide max-md:text-[22px]">
            React Next and Full Stack
          </span>
        </h3>
        <div className="grid grid-cols-3 gap-7 max-w-[1400px] mx-auto max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-6 relative">
          {fullstackProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              gradient={project.gradient}
              onClick={() => openModal(projects.indexOf(project))}
            />
          ))}
        </div>
      </div>

      {/* Ecommerce and Wordpress Category */}
      <div className="mb-20 max-md:mb-16 relative">
        {/* Category gradient background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[8%] w-[400px] h-[350px] bg-gradient-radial from-[#FFD93D] via-[#FFE4B5] to-transparent opacity-28 blur-[70px] max-md:w-[280px] max-md:h-[280px] max-md:left-[3%]" />
          <div className="absolute top-[15%] right-[8%] w-[450px] h-[400px] bg-gradient-radial from-[#FFA500] via-[#FFDAB9] to-transparent opacity-30 blur-[75px] max-md:w-[300px] max-md:h-[300px] max-md:right-[3%]" />
          <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[450px] bg-gradient-radial from-[#FFCC80]/48 via-[#FFF5E6]/38 to-transparent opacity-32 blur-[80px] max-md:w-[320px] max-md:h-[320px]" />
        </div>

        <h3 className="flex items-center gap-5 mb-10 pb-4 border-b-2 border-dark max-md:flex-col max-md:items-start max-md:gap-2 relative">
          <span className="text-[42px] font-semibold text-dark leading-none max-md:text-[32px]">
            02
          </span>
          <span className="text-[28px] font-semibold text-dark tracking-wide max-md:text-[22px]">
            Ecommerce and Wordpress
          </span>
        </h3>
        <div className="grid grid-cols-3 gap-7 max-w-[1400px] mx-auto max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-6 relative">
          {ecommerceProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              gradient={project.gradient}
              onClick={() => openModal(projects.indexOf(project))}
            />
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {isModalOpen && selectedProjectIndex !== null && (
        <ProjectModal
          project={projects[selectedProjectIndex]}
          onClose={closeModal}
          onNext={nextProject}
          onPrevious={previousProject}
        />
      )}
    </section>
  );
}

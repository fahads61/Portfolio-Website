"use client";

export default function Header() {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="flex justify-between items-center px-12 py-5 relative z-[100] bg-transparent max-md:px-8">
      <button
        onClick={() => scrollToSection("home")}
        className="font-serif text-[22px] italic font-normal text-dark cursor-pointer transition-opacity hover:opacity-70"
      >
        Ahmed.
      </button>

      <nav className="absolute left-1/2 -translate-x-1/2 flex gap-9 items-center max-md:static max-md:translate-x-0 max-md:gap-5">
        <button
          onClick={() => scrollToSection("home")}
          className="text-dark text-sm font-normal transition-opacity hover:opacity-60 cursor-pointer"
        >
          Home
        </button>
        <button
          onClick={() => scrollToSection("works")}
          className="text-dark text-sm font-normal transition-opacity hover:opacity-60 cursor-pointer"
        >
          Works
        </button>
        <button
          onClick={() => scrollToSection("about")}
          className="text-dark text-sm font-normal transition-opacity hover:opacity-60 cursor-pointer"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("services")}
          className="text-dark text-sm font-normal transition-opacity hover:opacity-60 cursor-pointer"
        >
          Services
        </button>
      </nav>

      <a
        href="https://www.upwork.com/freelancers/~01d5c4f7fb26b57c27"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-dark text-white px-7 py-2.5 rounded-[20px] text-sm font-normal transition-all hover:bg-yellow-400 hover:text-dark ml-auto"
      >
        Hire Me
      </a>
    </header>
  );
}

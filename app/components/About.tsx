"use client";

export default function About() {
  const stats = [
    { number: "5+", label: "Years Experience" },
    { number: "80+", label: "Projects Delivered" },
    { number: "50+", label: "Happy Clients" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  const techStack = [
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "WordPress",
    "Shopify",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "OpenAI API",
  ];

  return (
    <section
      className="py-24 px-12 bg-cream relative overflow-hidden max-md:px-8 max-md:py-16"
      id="about"
    >
      {/* Warm gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-0 w-[600px] h-[600px] bg-gradient-radial from-[#FFE4B5] via-[#FFF5E6] to-transparent opacity-50 blur-[80px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-gradient-radial from-[#FFDAB9] via-[#FFF0DC] to-transparent opacity-40 blur-[60px]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left side */}
        <div className="absolute top-20 left-10 w-20 h-20 border-2 border-[#ED8936]/20 rounded-full animate-float max-md:hidden" />
        <div className="absolute top-[30%] left-[5%] w-10 h-10 border-2 border-[#FFDAB9]/25 rounded-lg animate-float max-md:hidden" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-[15%] w-8 h-8 bg-[#FFD93D]/20 rounded-full animate-float-reverse max-md:hidden" />
        <div className="absolute top-[50%] left-[3%] w-6 h-6 bg-[#ED8936]/15 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[15%] left-[8%] w-12 h-12 border border-[#FFD93D]/15 rounded-lg rotate-12 animate-drift max-md:hidden" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[75%] left-[12%] w-5 h-5 bg-[#FFDAB9]/20 rounded-full animate-float max-md:hidden" style={{ animationDelay: '3s' }} />

        {/* Right side */}
        <div className="absolute top-40 right-20 w-12 h-12 bg-[#ED8936]/10 rounded-lg rotate-45 animate-float-slow max-md:hidden" />
        <div className="absolute top-[60%] right-[8%] w-16 h-16 border border-[#FFD93D]/15 rounded-full animate-drift max-md:hidden" />
        <div className="absolute bottom-[20%] right-[20%] w-6 h-6 bg-[#ED8936]/15 rounded-lg rotate-12 animate-pulse-soft max-md:hidden" />
        <div className="absolute top-[25%] right-[5%] w-8 h-8 border-2 border-[#ED8936]/10 rounded-full animate-float-reverse max-md:hidden" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[80%] right-[12%] w-10 h-10 bg-[#FFD93D]/10 rounded-lg rotate-45 animate-float max-md:hidden" style={{ animationDelay: '2.5s' }} />
        <div className="absolute bottom-[35%] right-[3%] w-5 h-5 bg-[#FFDAB9]/15 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '4s' }} />

        {/* Center scattered */}
        <div className="absolute top-[15%] left-[35%] w-4 h-4 bg-[#ED8936]/10 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '1.8s' }} />
        <div className="absolute top-[45%] right-[40%] w-5 h-5 border border-[#FFD93D]/10 rounded-full animate-drift max-md:hidden" style={{ animationDelay: '3.2s' }} />
        <div className="absolute bottom-[10%] left-[40%] w-6 h-6 bg-[#FFDAB9]/10 rounded-lg rotate-12 animate-float max-md:hidden" style={{ animationDelay: '2.8s' }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative">
        <h2 className="text-5xl font-bold text-center tracking-wide mb-20 text-dark max-md:text-4xl max-md:mb-12">
          ABOUT ME
        </h2>

        <div className="grid grid-cols-2 gap-16 items-center max-lg:grid-cols-1 max-lg:gap-12">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-2 rounded-full text-sm mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Available for Projects
            </div>

            <h3 className="text-4xl font-bold text-dark mb-4 max-md:text-3xl">
              Hi, I'm <span className="text-[#ED8936]">Ahmed</span>
            </h3>

            <p className="text-xl text-gray-600 mb-6 font-medium">
              Full Stack Developer | React | Next.js | WordPress | Ecommerce | AI
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              I'm a skilled Full Stack Developer specializing in React Development,
              Next.js, Node.js, WordPress, and Shopify. With over 5 years of experience,
              I deliver high-performing, scalable web applications and eCommerce solutions
              that drive real business results.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              I create AI-powered web solutions using OpenAI ChatGPT API integration,
              intelligent chatbots, and automation systems. Whether you need a custom
              web application, SaaS platform, eCommerce store, or business website,
              I build modern solutions tailored to your specific needs.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 max-md:grid-cols-2">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="group text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-[#ED8936]/20"
                >
                  <div className="text-3xl font-bold text-dark mb-1 group-hover:text-[#ED8936] transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Tech Stack & Why Me */}
          <div className="space-y-8">
            {/* Tech Stack */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-radial from-[#ED8936]/10 to-transparent rounded-full" />
              <h4 className="text-xl font-bold text-dark mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-[#ED8936]/10 rounded-lg flex items-center justify-center text-[#ED8936]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-3 relative">
                {techStack.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-cream rounded-full text-sm font-medium text-dark border border-gray-200 hover:bg-[#ED8936] hover:text-white hover:border-[#ED8936] transition-all duration-300 cursor-default hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Why Work With Me */}
            <div className="bg-dark text-white p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-radial from-[#ED8936]/20 to-transparent rounded-full" />
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED8936] via-[#FFD93D] to-[#ED8936]" />
              <h4 className="text-xl font-bold mb-6 flex items-center gap-3 relative">
                <span className="w-10 h-10 bg-[#ED8936] rounded-lg flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </span>
                Why Work With Me?
              </h4>
              <ul className="space-y-4 relative">
                <li className="flex items-center gap-3 group">
                  <span className="w-6 h-6 bg-[#FFD93D]/20 rounded-full flex items-center justify-center text-[#FFD93D] group-hover:bg-[#FFD93D] group-hover:text-dark transition-all">✓</span>
                  <span className="group-hover:text-[#FFD93D] transition-colors">Full Stack Expertise & Modern JavaScript Mastery</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <span className="w-6 h-6 bg-[#FFD93D]/20 rounded-full flex items-center justify-center text-[#FFD93D] group-hover:bg-[#FFD93D] group-hover:text-dark transition-all">✓</span>
                  <span className="group-hover:text-[#FFD93D] transition-colors">eCommerce Specialist with SEO & Performance Focus</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <span className="w-6 h-6 bg-[#FFD93D]/20 rounded-full flex items-center justify-center text-[#FFD93D] group-hover:bg-[#FFD93D] group-hover:text-dark transition-all">✓</span>
                  <span className="group-hover:text-[#FFD93D] transition-colors">AI-Powered Solutions & Client-First Approach</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <span className="w-6 h-6 bg-[#FFD93D]/20 rounded-full flex items-center justify-center text-[#FFD93D] group-hover:bg-[#FFD93D] group-hover:text-dark transition-all">✓</span>
                  <span className="group-hover:text-[#FFD93D] transition-colors">Fortune 50-level expertise with proven results</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <span className="w-6 h-6 bg-[#FFD93D]/20 rounded-full flex items-center justify-center text-[#FFD93D] group-hover:bg-[#FFD93D] group-hover:text-dark transition-all">✓</span>
                  <span className="group-hover:text-[#FFD93D] transition-colors">Clean, maintainable code following best practices</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

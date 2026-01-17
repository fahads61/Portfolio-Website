"use client";

export default function Services() {
  const services = [
    {
      icon: "🚀",
      title: "Full Stack Development",
      description:
        "Complete web applications with React, Next.js, Node.js, and modern databases.",
      color: "#667EEA",
    },
    {
      icon: "⚛️",
      title: "React & Next.js",
      description:
        "Fast, interactive web apps with server-side rendering and modern UI/UX.",
      color: "#61DAFB",
    },
    {
      icon: "🎨",
      title: "WordPress Development",
      description:
        "Custom themes, WooCommerce stores, and complete WordPress solutions.",
      color: "#21759B",
    },
    {
      icon: "🛒",
      title: "Shopify Development",
      description:
        "Custom themes, store setup, and optimization for maximum conversions.",
      color: "#96BF48",
    },
    {
      icon: "💳",
      title: "eCommerce Solutions",
      description:
        "Complete online stores with secure payments and inventory management.",
      color: "#ED8936",
    },
    {
      icon: "🔧",
      title: "Backend Development",
      description:
        "REST APIs, databases, authentication, and scalable server solutions.",
      color: "#48BB78",
    },
    {
      icon: "🤖",
      title: "AI Integration",
      description:
        "ChatGPT, OpenAI API integration, and intelligent automation systems.",
      color: "#5F27CD",
    },
    {
      icon: "📈",
      title: "Website Optimization",
      description:
        "Performance, speed, SEO optimization, and mobile-responsive design.",
      color: "#F56565",
    },
  ];

  const upworkUrl = "https://www.upwork.com/freelancers/~01d5c4f7fb26b57c27";

  return (
    <section
      className="py-24 px-12 bg-cream relative overflow-hidden max-md:px-8 max-md:py-16"
      id="services"
    >
      {/* Warm gradient background - matching hero */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-gradient-radial from-[#FFE4B5] via-[#FFF5E6] to-transparent opacity-60 blur-[80px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-gradient-radial from-[#FFDAB9] via-[#FFF0DC] to-transparent opacity-50 blur-[100px]" />
        <div className="absolute top-[50%] left-[50%] w-[400px] h-[400px] bg-gradient-radial from-[#FFE4B5]/30 to-transparent opacity-40 blur-[60px]" />

        {/* Bottom subtle orange/yellow glow - left */}
        <div className="absolute bottom-[5%] left-[12%] w-[480px] h-[420px] bg-gradient-radial from-[#FFD93D] via-[#FFE4B5] to-transparent opacity-40 blur-[75px] max-md:w-[300px] max-md:h-[300px] max-md:left-[5%]" />

        {/* Bottom subtle orange/yellow glow - right */}
        <div className="absolute bottom-[5%] right-[12%] w-[520px] h-[470px] bg-gradient-radial from-[#FFA500] via-[#FFDAB9] to-transparent opacity-45 blur-[80px] max-md:w-[320px] max-md:h-[320px] max-md:right-[5%]" />

        {/* Bottom center subtle warm glow */}
        <div className="absolute bottom-[0%] left-1/2 -translate-x-1/2 w-[580px] h-[530px] bg-gradient-radial from-[#FFCC80]/52 via-[#FFF5E6]/42 to-transparent opacity-48 blur-[85px] max-md:w-[360px] max-md:h-[360px]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left side */}
        <div className="absolute top-[10%] left-[5%] w-18 h-18 border-2 border-[#ED8936]/15 rounded-full animate-float max-md:hidden" />
        <div className="absolute top-60 left-16 w-16 h-16 bg-[#FFD93D]/10 rounded-lg rotate-12 animate-float-slow max-md:hidden" />
        <div className="absolute top-[45%] left-[5%] w-8 h-8 bg-[#FFDAB9]/20 rounded-full animate-pulse-soft max-md:hidden" />
        <div className="absolute bottom-40 left-[20%] w-6 h-6 border-2 border-[#FFD93D]/20 rotate-45 animate-drift max-md:hidden" />
        <div className="absolute bottom-[25%] left-[8%] w-14 h-14 border-2 border-[#FFD93D]/10 rounded-full animate-drift max-md:hidden" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[70%] left-[3%] w-5 h-5 bg-[#ED8936]/15 rounded-full animate-float max-md:hidden" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[10%] left-[15%] w-10 h-10 border border-[#FFDAB9]/20 rounded-lg rotate-12 animate-float-reverse max-md:hidden" style={{ animationDelay: '3.5s' }} />

        {/* Right side */}
        <div className="absolute top-32 right-20 w-24 h-24 border-2 border-[#ED8936]/15 rounded-full animate-float max-md:hidden" />
        <div className="absolute top-[25%] right-[5%] w-12 h-12 border border-[#ED8936]/10 rounded-lg animate-float max-md:hidden" style={{ animationDelay: '3s' }} />
        <div className="absolute bottom-60 right-[10%] w-10 h-10 bg-[#ED8936]/15 rounded-full animate-float-reverse max-md:hidden" />
        <div className="absolute top-[55%] right-[3%] w-8 h-8 bg-[#FFD93D]/10 rounded-lg rotate-45 animate-pulse-soft max-md:hidden" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[20%] right-[8%] w-6 h-6 border-2 border-[#FFDAB9]/15 rounded-full animate-drift max-md:hidden" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-[80%] right-[15%] w-12 h-12 bg-[#ED8936]/10 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '4s' }} />

        {/* Center scattered */}
        <div className="absolute top-[15%] left-[30%] w-4 h-4 bg-[#FFD93D]/15 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '1.8s' }} />
        <div className="absolute top-[35%] right-[35%] w-5 h-5 border border-[#ED8936]/10 rounded-full animate-float max-md:hidden" style={{ animationDelay: '2.2s' }} />
        <div className="absolute bottom-[35%] left-[40%] w-6 h-6 bg-[#FFDAB9]/10 rounded-lg rotate-12 animate-drift max-md:hidden" style={{ animationDelay: '3.8s' }} />
        <div className="absolute top-[60%] left-[45%] w-4 h-4 border-2 border-[#FFD93D]/10 rounded-full animate-float-reverse max-md:hidden" style={{ animationDelay: '4.5s' }} />
        <div className="absolute bottom-[15%] right-[40%] w-5 h-5 bg-[#ED8936]/10 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '0.8s' }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-wide mb-6 text-dark max-md:text-4xl">
            SERVICES
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Professional web development solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-7 rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Colored border on top */}
              <div
                className="absolute top-0 left-0 w-full h-1"
                style={{ backgroundColor: service.color }}
              />

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${service.color}15` }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-dark mb-3 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Hire Me Button */}
              <a
                href={upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                style={{ color: service.color }}
              >
                Hire Me
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-br from-dark to-gray-800 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-white/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-radial from-white/5 to-transparent rounded-full blur-2xl" />

          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-white mb-4 max-md:text-2xl">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Let's work together to bring your ideas to life with quality code and modern design
            </p>
            <a
              href={upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-dark px-8 py-4 rounded-full font-semibold hover:bg-cream hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              View Upwork Profile
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 12L16 4M16 4V12M16 4H8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

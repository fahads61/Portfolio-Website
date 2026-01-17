"use client";

import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Works", href: "#works" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
  ];

  const services = [
    "Full Stack Development",
    "React & Next.js",
    "WordPress Development",
    "Shopify & eCommerce",
    "AI Integration",
    "API Development",
  ];

  return (
    <footer className="bg-cream text-dark relative overflow-hidden" id="contact">
      {/* Warm gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-[#FFE4B5] via-[#FFF5E6] to-transparent opacity-50 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-[#FFDAB9] via-[#FFF0DC] to-transparent opacity-40 blur-[80px]" />
        <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] bg-gradient-radial from-[#ED8936]/10 to-transparent opacity-30 blur-[60px]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left side */}
        <div className="absolute top-[15%] left-[5%] w-14 h-14 border-2 border-[#ED8936]/10 rounded-full animate-float max-md:hidden" />
        <div className="absolute bottom-60 left-20 w-10 h-10 bg-[#FFD93D]/10 rounded-lg rotate-45 animate-float-slow max-md:hidden" />
        <div className="absolute top-[30%] left-[10%] w-12 h-12 border border-[#FFDAB9]/20 rounded-full animate-float-reverse max-md:hidden" />
        <div className="absolute top-[50%] left-[3%] w-6 h-6 bg-[#ED8936]/15 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[20%] left-[12%] w-8 h-8 border border-[#FFD93D]/15 rounded-lg rotate-12 animate-drift max-md:hidden" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-[75%] left-[8%] w-5 h-5 bg-[#FFDAB9]/15 rounded-full animate-float max-md:hidden" style={{ animationDelay: '3s' }} />

        {/* Right side */}
        <div className="absolute top-40 right-16 w-16 h-16 border-2 border-[#ED8936]/10 rounded-full animate-float max-md:hidden" />
        <div className="absolute bottom-[40%] right-[15%] w-8 h-8 bg-[#ED8936]/10 rounded-lg animate-drift max-md:hidden" />
        <div className="absolute top-[60%] right-[25%] w-6 h-6 bg-[#FFD93D]/15 rounded-full animate-pulse-soft max-md:hidden" />
        <div className="absolute top-[20%] right-[8%] w-10 h-10 border border-[#FFDAB9]/15 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[15%] right-[10%] w-7 h-7 bg-[#ED8936]/10 rounded-lg rotate-45 animate-float-reverse max-md:hidden" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[45%] right-[5%] w-5 h-5 border-2 border-[#FFD93D]/10 rounded-full animate-float max-md:hidden" style={{ animationDelay: '4s' }} />

        {/* Center scattered */}
        <div className="absolute top-[10%] left-[35%] w-4 h-4 bg-[#ED8936]/10 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '0.8s' }} />
        <div className="absolute top-[35%] right-[40%] w-5 h-5 border border-[#FFD93D]/10 rounded-full animate-drift max-md:hidden" style={{ animationDelay: '3.2s' }} />
        <div className="absolute bottom-[30%] left-[45%] w-6 h-6 bg-[#FFDAB9]/10 rounded-lg rotate-12 animate-float max-md:hidden" style={{ animationDelay: '1.8s' }} />
        <div className="absolute top-[70%] left-[30%] w-4 h-4 border-2 border-[#ED8936]/10 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '2.8s' }} />
      </div>

      {/* CTA Section */}
      <div className="relative">
        <div className="max-w-[1400px] mx-auto px-12 py-20 max-md:px-8 max-md:py-16 relative">
          <div className="bg-dark rounded-3xl p-12 text-center max-md:p-8 text-white relative overflow-hidden shadow-2xl">
            {/* Decorative gradient overlay */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-radial from-[#ED8936]/30 to-transparent rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-gradient-radial from-[#FFD93D]/20 to-transparent rounded-full" />
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#ED8936] via-[#FFD93D] to-[#ED8936]" />

            <div className="relative">
              <span className="inline-block px-4 py-1.5 bg-[#ED8936]/20 text-[#ED8936] rounded-full text-sm font-medium mb-4">
                Ready to Start?
              </span>
              <h2 className="text-4xl font-bold mb-4 max-md:text-3xl">
                Let's Build Your Project!
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
                Whether you need a custom web application, eCommerce store, SaaS platform,
                or want to elevate your digital presence, I'm here to help turn your vision
                into a high-performing web solution.
              </p>
            </div>
            <div className="flex items-center justify-center gap-4 flex-wrap relative">
              <Link
                href="mailto:ahmed@example.com"
                className="group bg-[#ED8936] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#DD7826] transition-all duration-300 inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:scale-110 transition-transform"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Send a Message
              </Link>
              <Link
                href="#"
                className="group bg-white text-dark px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:scale-110 transition-transform text-[#0077B5]"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                Connect on LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-dark/10 relative">
        <div className="max-w-[1400px] mx-auto px-12 py-16 max-md:px-8 max-md:py-12">
          <div className="grid grid-cols-4 gap-12 max-lg:grid-cols-2 max-md:grid-cols-1">
            {/* Brand */}
            <div className="col-span-1">
              <div className="font-serif text-2xl italic mb-4 text-dark">Ahmed.</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Full Stack Developer specializing in React, Next.js, WordPress, and
                eCommerce solutions. Building modern, scalable web applications that
                drive business results.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href="#"
                  className="group w-10 h-10 bg-dark/10 rounded-full flex items-center justify-center hover:bg-[#0077B5] hover:text-white transition-all duration-300 text-dark hover:scale-110 hover:shadow-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:scale-110 transition-transform"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </Link>
                <Link
                  href="#"
                  className="group w-10 h-10 bg-dark/10 rounded-full flex items-center justify-center hover:bg-dark hover:text-white transition-all duration-300 text-dark hover:scale-110 hover:shadow-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:scale-110 transition-transform"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </Link>
                <Link
                  href="#"
                  className="group w-10 h-10 bg-dark/10 rounded-full flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-all duration-300 text-dark hover:scale-110 hover:shadow-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:scale-110 transition-transform"
                  >
                    <path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753C20.18 7.773 21.692 5.25 22 4.009z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-dark flex items-center gap-2">
                <span className="w-8 h-0.5 bg-[#ED8936]"></span>
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-[#ED8936] transition-all duration-300 text-sm inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-[#ED8936] transition-all duration-300"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-dark flex items-center gap-2">
                <span className="w-8 h-0.5 bg-[#ED8936]"></span>
                Services
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href="#services"
                      className="text-gray-600 hover:text-[#ED8936] transition-all duration-300 text-sm inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-[#ED8936] transition-all duration-300"></span>
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-dark flex items-center gap-2">
                <span className="w-8 h-0.5 bg-[#ED8936]"></span>
                Get In Touch
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#ED8936] mt-1 flex-shrink-0"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-dark font-medium">contact@ahmed.dev</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#ED8936] mt-1 flex-shrink-0"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-dark font-medium">Available Worldwide</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#ED8936] mt-1 flex-shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <div>
                    <p className="text-sm text-gray-500">Response Time</p>
                    <p className="text-dark font-medium">Within 24 hours</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark/10 relative">
        <div className="max-w-[1400px] mx-auto px-12 py-6 max-md:px-8">
          <div className="flex items-center justify-between max-md:flex-col max-md:gap-4 max-md:text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Ahmed. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Design and develop by Ahmed S.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

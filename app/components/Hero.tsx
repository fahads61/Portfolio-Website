import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative px-12 pt-5 pb-16 min-h-[600px] mt-8 max-md:px-8 overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top gradients */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-gradient-radial from-[#FFE4B5] via-[#FFF5E6] to-transparent opacity-80 blur-[60px] max-md:w-[500px] max-md:h-[500px]" />
        <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-gradient-radial from-[#FFDAB9] via-[#FFF0DC] to-transparent opacity-60 blur-[40px] max-md:w-[350px] max-md:h-[350px]" />

        {/* Bottom subtle orange/yellow glow - left */}
        <div className="absolute bottom-[5%] left-[12%] w-[500px] h-[450px] bg-gradient-radial from-[#FFD93D] via-[#FFE4B5] to-transparent opacity-42 blur-[75px] max-md:w-[320px] max-md:h-[320px] max-md:left-[5%]" />

        {/* Bottom subtle orange/yellow glow - right */}
        <div className="absolute bottom-[5%] right-[12%] w-[550px] h-[500px] bg-gradient-radial from-[#FFA500] via-[#FFDAB9] to-transparent opacity-48 blur-[80px] max-md:w-[350px] max-md:h-[350px] max-md:right-[5%]" />

        {/* Bottom center subtle warm glow */}
        <div className="absolute bottom-[0%] left-1/2 -translate-x-1/2 w-[600px] h-[550px] bg-gradient-radial from-[#FFCC80]/55 via-[#FFF5E6]/45 to-transparent opacity-50 blur-[85px] max-md:w-[380px] max-md:h-[380px]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left side floating elements */}
        <div className="absolute top-[15%] left-[8%] w-16 h-16 border-2 border-[#ED8936]/20 rounded-full animate-float max-md:hidden" />
        <div className="absolute top-[60%] left-[5%] w-8 h-8 bg-[#ED8936]/10 rounded-full animate-float-reverse max-md:hidden" />
        <div className="absolute top-[40%] left-[3%] w-6 h-6 bg-[#FFDAB9]/30 rounded-full animate-pulse-soft max-md:hidden" />
        <div className="absolute top-[80%] left-[10%] w-10 h-10 border border-[#FFD93D]/20 rounded-lg rotate-12 animate-drift max-md:hidden" />
        <div className="absolute top-[30%] left-[2%] w-4 h-4 bg-[#ED8936]/15 rounded-full animate-float max-md:hidden" style={{ animationDelay: '1s' }} />

        {/* Right side floating elements */}
        <div className="absolute top-[25%] right-[12%] w-10 h-10 bg-[#FFD93D]/15 rounded-lg rotate-45 animate-float-slow max-md:hidden" />
        <div className="absolute top-[70%] right-[8%] w-12 h-12 border-2 border-[#FFD93D]/15 rounded-lg rotate-12 animate-drift max-md:hidden" />
        <div className="absolute top-[50%] right-[5%] w-14 h-14 border border-[#ED8936]/10 rounded-full animate-float max-md:hidden" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[85%] right-[15%] w-8 h-8 bg-[#FFDAB9]/20 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[35%] right-[3%] w-5 h-5 border-2 border-[#ED8936]/15 rounded-full animate-float-reverse max-md:hidden" />

        {/* Center/scattered floating elements */}
        <div className="absolute top-[10%] left-[25%] w-4 h-4 bg-[#FFD93D]/10 rounded-full animate-float max-md:hidden" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[90%] left-[30%] w-6 h-6 border border-[#ED8936]/10 rounded-lg rotate-45 animate-drift max-md:hidden" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-[5%] right-[25%] w-5 h-5 bg-[#FFDAB9]/15 rounded-full animate-pulse-soft max-md:hidden" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[75%] right-[30%] w-7 h-7 border border-[#FFD93D]/10 rounded-full animate-float-slow max-md:hidden" style={{ animationDelay: '4s' }} />
      </div>
      <div className="relative max-w-[1400px] mx-auto h-[610px] max-lg:h-[548px] max-md:h-auto">
        {/* Hey, there text */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 font-serif text-[140px] italic font-light text-dark tracking-[-3px] z-[1] whitespace-nowrap leading-none max-lg:text-[100px] max-md:static max-md:translate-x-0 max-md:text-[70px] max-md:mb-5 flex items-center">
          <span>Hey,</span>
          <span className="inline-block w-[150px] max-lg:w-[120px] max-md:w-[80px]"></span>
          <span>there</span>
        </div>

        {/* Left side decorative photo - behind main photo */}
        <div className="absolute top-[60px] left-[200px] w-[420px] h-[450px] z-[1] max-lg:w-[360px] max-lg:h-[380px] max-lg:left-[120px] max-md:hidden">
          <Image
            src="/rightphoto.png"
            alt="Decorative"
            width={320}
            height={450}
            className="w-full h-full object-cover object-top rounded-[10rem] scale-95"
          />
        </div>

        {/* Center person image */}
        <div className="absolute -top-[20px] left-1/2 -translate-x-1/2 w-[605px] h-[750px] z-[2] flex items-end justify-center max-lg:w-[548px] max-lg:h-[692px] max-md:static max-md:translate-x-0 max-md:my-5 max-md:mx-auto max-md:w-[461px] max-md:h-[576px]">
          <Image
            src="/photo2.png"
            alt="Ahmed - Full Stack Web Developer"
            width={605}
            height={750}
            className="w-full h-full object-contain object-bottom"
            priority
          />
        </div>

        {/* Left side content */}
        <div className="absolute top-[180px] left-0 flex items-center gap-2 text-[13px] text-dark z-[3] max-md:static max-md:my-5">
          <span className="w-2 h-2 bg-yellow-400 rounded-full" />
          <span>Available for new opportunities</span>
        </div>

        <div className="absolute top-[220px] left-0 font-anton text-[90px] leading-[0.9] tracking-[-0.01em] text-dark z-[3] uppercase max-lg:text-[70px] max-md:static max-md:text-[48px] max-md:my-5">
          I AM
          <br />
          AHMED
        </div>

        {/* Right side content */}
        <div className="absolute top-[180px] right-0 max-w-[240px] text-[13px] leading-[1.5] text-dark z-[3] max-md:static max-md:max-w-none max-md:my-5">
          Specialized in React, Next.js, WordPress, Shopify, and AI Solutions.
        </div>

        <div className="absolute top-[250px] right-0 font-anton text-[72px] leading-[0.9] tracking-[-0.01em] text-dark text-right z-[3] uppercase max-lg:text-[56px] max-md:static max-md:text-[48px] max-md:my-5 max-md:text-left">
          FULL STACK
          <br />
          WEB
          <br />
          DEVELOPER
        </div>

        {/* Hire Me Button */}
        <a
          href="https://www.upwork.com/freelancers/~01d5c4f7fb26b57c27"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-dark text-white px-12 py-4 rounded-[30px] text-base font-semibold transition-all duration-300 z-[3] shadow-[0_4px_15px_rgba(0,0,0,0.2)] hover:bg-yellow-400 hover:text-dark hover:-translate-y-[3px] hover:shadow-[0_6px_20px_rgba(255,193,7,0.4)] max-md:static max-md:translate-x-0 max-md:inline-block max-md:mt-8"
        >
          Hire Me
        </a>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Globe, ArrowRight, Mail, Link2 } from "lucide-react";
import VideoBackground from "./VideoBackground";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const opacityRef = useRef(0);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let raf: number | null = null;

    const animateOpacity = (from: number, to: number, duration: number) => {
      if (raf) cancelAnimationFrame(raf);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const value = from + (to - from) * t;
        opacityRef.current = value;
        video.style.opacity = String(value);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const handleCanPlay = () => {
      video.play().catch(() => {});
      animateOpacity(0, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && opacityRef.current > 0.01) {
        animateOpacity(opacityRef.current, 0, 500);
      }
    };

    const handleEnded = () => {
      opacityRef.current = 0;
      video.style.opacity = "0";
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
        animateOpacity(0, 1, 500);
      }, 100);
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="min-h-screen overflow-hidden relative flex flex-col">
      <VideoBackground
        src="/videos/hero.mp4"
        className="absolute inset-0 w-full h-full object-cover object-bottom"
        videoProps={{ style: { opacity: 0 } }}
        onVideoRef={(el) => (videoRef.current = el)}
      />
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      {/* Navbar */}
      <div className="relative z-20 px-6 py-6">
        <nav className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Globe size={24} className="text-white" />
            <span className="text-white font-semibold text-lg ml-2">Nexa</span>
            <div className="hidden md:flex items-center gap-8 ml-8">
              <a href="#services" className="text-white/80 hover:text-white text-sm font-medium">
                Services
              </a>
              <a href="#approach" className="text-white/80 hover:text-white text-sm font-medium">
                Approach
              </a>
              <a href="#about" className="text-white/80 hover:text-white text-sm font-medium">
                About
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-white text-sm font-medium">Sign Up</button>
            <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium">
              Login
            </button>
          </div>
        </nav>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]">
        <h1
          className="text-6xl md:text-8xl lg:text-9xl text-white tracking-tight mb-10"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          You dream it, <em className="italic">we</em> build it.
        </h1>

        <form
          className="max-w-xl w-full liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3 mb-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="bg-transparent flex-1 text-white placeholder:text-white/40 outline-none text-sm"
          />
          <button
            type="submit"
            className="bg-white rounded-full p-3 text-black flex items-center justify-center"
            aria-label="Get started"
          >
            <ArrowRight size={20} />
          </button>
        </form>

        <p className="text-white text-sm leading-relaxed px-4 max-w-md mb-8">
          Your business stays yours. Tell us what you want to build, and we turn the idea
          into a working app or website — start to finish.
        </p>

        <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors">
          How We Work
        </button>
      </div>

      {/* Social icons */}
      <div className="relative z-10 flex justify-center gap-4 pb-12">
        <a
          href="#"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Email"
        >
          <Mail size={20} />
        </a>
        <a
          href="#"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Portfolio link"
        >
          <Link2 size={20} />
        </a>
        <a
          href="#"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          aria-label="Website"
        >
          <Globe size={20} />
        </a>
      </div>
    </section>
  );
}

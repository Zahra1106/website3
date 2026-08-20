import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import VideoBackground from "./VideoBackground";

const services = [
  {
    tag: "Strategy",
    title: "Discovery & Planning",
    description:
      "We start by understanding your idea, your users, and your goals — turning a rough concept into a clear plan for what to build.",
    video: "/videos/service-1.mp4",
  },
  {
    tag: "Craft",
    title: "Design & Execution",
    description:
      "From UI design to Flutter and web development, we build and ship the product — polished, functional, and ready for your business.",
    video: "/videos/service-2.mp4",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="liquid-glass rounded-3xl overflow-hidden group"
    >
      <div className="relative aspect-video overflow-hidden">
        <VideoBackground
          src={service.video}
          loop
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-4">
          <span className="text-white/40 text-xs tracking-widest uppercase">
            {service.tag}
          </span>
          <div className="liquid-glass rounded-full p-2 text-white">
            <ArrowUpRight size={16} />
          </div>
        </div>
        <h3 className="text-white text-xl md:text-2xl mb-3 tracking-tight">
          {service.title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="bg-black py-28 md:py-40 px-6 overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-between mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl text-white tracking-tight">
            What we do
          </h2>
          <span className="text-white/40 text-sm hidden md:block">
            Our services
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

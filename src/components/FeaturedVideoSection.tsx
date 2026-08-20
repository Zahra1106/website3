import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import VideoBackground from "./VideoBackground";

export default function FeaturedVideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="approach"
      className="bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
        className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden aspect-video"
      >
        <VideoBackground
          src="/videos/approach.mp4"
          loop
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="liquid-glass rounded-2xl p-6 md:p-8 max-w-md">
            <p className="text-white/50 text-xs tracking-widest uppercase mb-3">
              Our Approach
            </p>
            <p className="text-white text-sm md:text-base leading-relaxed">
              You bring the vision — we handle the build. Every idea starts as a
              conversation and ends as a working app or website, ready for your
              business to grow on.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium"
          >
            See our work
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

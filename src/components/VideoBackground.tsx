import { useState } from "react";

interface VideoBackgroundProps {
  src: string;
  className?: string;
  loop?: boolean;
  onVideoRef?: (el: HTMLVideoElement | null) => void;
  videoProps?: React.VideoHTMLAttributes<HTMLVideoElement>;
}

/**
 * Drop your own footage into /public/videos and point `src` at it
 * (e.g. src="/videos/hero.mp4"). Until a file exists at that path,
 * this renders a soft animated gradient in the same spot so layout
 * and motion still preview correctly.
 */
export default function VideoBackground({
  src,
  className = "",
  loop = false,
  onVideoRef,
  videoProps = {},
}: VideoBackgroundProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} bg-[linear-gradient(120deg,#0a0a0a,#1a1a1a,#0a0a0a)] bg-[length:200%_200%] animate-[gradientShift_8s_ease_infinite]`}
      />
    );
  }

  return (
    <video
      ref={onVideoRef}
      className={className}
      muted
      autoPlay
      loop={loop}
      playsInline
      preload="auto"
      onError={() => setFailed(true)}
      {...videoProps}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Play, Pause } from "lucide-react";
import { prepare } from "./scenes";

const Playback = createContext(null);
export function MotionProvider({ children, viewing }) {
  const [playing, set] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => set(!query.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return (
    <Playback.Provider
      value={{ playing, toggle: () => set((v) => !v), viewing }}
    >
      {children}
    </Playback.Provider>
  );
}
export function PlaybackButton({ project }) {
  const { playing, toggle } = useContext(Playback);
  if (!project.motion) return null;
  const Icon = playing ? Pause : Play;
  return (
    <button
      className="playback"
      onClick={toggle}
      aria-label={playing ? "Pause artwork motion" : "Play artwork motion"}
      title={playing ? "Pause artwork motion" : "Play artwork motion"}
    >
      <Icon size={17} fill="currentColor" />
    </button>
  );
}

export function Artwork({
  project,
  slide = 0,
  preview = false,
  stack = false,
}) {
  const { motion, images, title, category } = project;
  const { playing, viewing } = useContext(Playback);
  const image = useRef(),
    canvas = useRef(),
    time = useRef(0),
    paint = useRef();
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!motion) return;
    const observer = new IntersectionObserver(([e]) =>
      setVisible(e.isIntersecting),
    );
    observer.observe(image.current);
    return () => observer.disconnect();
  }, [motion]);
  useEffect(() => {
    if (!motion || !ready || !visible || !playing || (!preview && viewing))
      return;
    const ctx = canvas.current.getContext("2d");
    if (!ctx) return;
    paint.current ??= prepare(image.current, motion);
    let frame, last;
    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (last !== undefined && now - last < 32) return;
      if (last !== undefined) time.current += Math.min(70, now - last) / 1000;
      last = now;
      paint.current(ctx, time.current);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [motion, ready, visible, playing, viewing, preview]);
  const still = (
    <img
      ref={image}
      className={preview ? "preview" : undefined}
      onLoad={() => setReady(true)}
      loading={stack || preview ? "eager" : "lazy"}
      src={images[slide]}
      alt={
        title + " — " + category + (images.length > 1 ? " " + (slide + 1) : "")
      }
    />
  );
  if (!motion) return still;
  return (
    <span className="scene">
      {still}
      <canvas ref={canvas} width="808" height="632" aria-hidden="true" />
    </span>
  );
}

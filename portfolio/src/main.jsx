import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  X,
  Plus,
  Globe2,
  Maximize2,
} from "lucide-react";
import { Artwork, PlaybackButton, MotionProvider } from "./Artwork";
import { issues, projects, categories, mats, cisd, ventra } from "./work";
import "./style.css";

function Mark({ smile = false }) {
  return (
    <svg
      className={smile ? "seal" : "mark"}
      viewBox="-50 -50 100 100"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          transform={"rotate(" + i * 30 + ")"}
          x={smile ? -12 : -5}
          y="-49"
          width={smile ? 24 : 10}
          height="50"
          rx={smile ? 12 : 0}
        />
      ))}
      {smile && (
        <g fill="currentColor">
          <ellipse cx="-10" cy="-9" rx="3.5" ry="9" />
          <ellipse cx="10" cy="-9" rx="3.5" ry="9" />
          <path
            d="M-21 6 Q0 39 21 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
function Controls({ index, total, move }) {
  return (
    <div className="controls">
      <button aria-label="Previous design" onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <span>
        {String(index + 1).padStart(2, "0")} / {total}
      </span>
      <button aria-label="Next design" onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}
function Issues({ project }) {
  if (project !== cisd) return null;
  return (
    <div className="issues">
      {issues.map(({ number, date, url }) => (
        <a key={number} href={url} target="_blank" rel="noreferrer">
          <img src={"./work/cisd-" + number + ".png"} alt="" loading="lazy" />
          <span>
            Issue {number} · PDF <ArrowUpRight size={16} />
            <small>{date}</small>
          </span>
        </a>
      ))}
    </div>
  );
}
function External({ project: p }) {
  return (
    p.url && (
      <a className="under" href={p.url} target="_blank" rel="noreferrer">
        {p.url.includes("behance.net") ? "View on Behance" : "Visit site"}{" "}
        <ArrowUpRight size={19} />
      </a>
    )
  );
}
const sampler = [
  mats[0],
  cisd,
  mats[2],
  projects.find((p) => p.slug === "brand-design-bashir-trading"),
  ventra,
  projects.find((p) => p.slug === "packaging-cannon-keys"),
];
function Gallery({ open, stack = false }) {
  const items = stack ? sampler : mats;
  const [index, set] = useState(0);
  const at = (n) => items[(index + n + items.length) % items.length];
  const move = (n) => set((index + n + items.length) % items.length);
  return (
    <div className={stack ? "stack" : "series"}>
      <div className="prints">
        {stack &&
          [1, 2].map((n) => (
            <button
              key={n}
              className={"back b" + n}
              onClick={() => move(n)}
              aria-label={"Bring forward " + at(n).title}
            >
              <img src={at(n).images[0]} alt="" />
            </button>
          ))}
        <button
          className="front"
          onClick={() => open(at(0), items)}
          aria-label={"Inspect " + at(0).title}
        >
          <Artwork key={at(0).slug} project={at(0)} stack={stack} />
          {stack ? <Mark smile /> : <Maximize2 />}
        </button>
      </div>
      <div className="caption">
        <span aria-live="polite">
          {at(0).title}
          {stack && " — " + at(0).category}
        </span>
        <div className="transport">
          <PlaybackButton project={at(0)} />
          <Controls index={index} total={items.length} move={move} />
        </div>
      </div>
    </div>
  );
}
function Viewer({ selection, close }) {
  const dialog = useRef();
  const [index, set] = useState(selection.index);
  const [slide, show] = useState(0);
  const list = selection.list,
    p = list[index];
  function move(n) {
    set((index + n + list.length) % list.length);
    show(0);
    dialog.current.scrollTop = 0;
  }
  useEffect(() => {
    const d = dialog.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div className="inside">
        <div className="row">
          {list.length > 1 ? (
            <Controls index={index} total={list.length} move={move} />
          ) : (
            <span>{p.category}</span>
          )}
          <div className="transport">
            <PlaybackButton project={p} />
            <button aria-label="Close preview" onClick={close} autoFocus>
              <X />
            </button>
          </div>
        </div>
        {p.images.length > 0 && (
          <Artwork key={p.slug + slide} project={p} slide={slide} preview />
        )}
        {p.images.length > 1 && (
          <div className="thumbs">
            {p.images.map((src, i) => (
              <button
                key={src}
                aria-pressed={i === slide}
                onClick={() => show(i)}
              >
                <img src={src} alt={"View image " + (i + 1)} />
              </button>
            ))}
          </div>
        )}
        <div aria-live="polite">
          <h2 id="title">{p.title}</h2>
          <strong>{p.tools || p.category}</strong>
          <p>{p.body}</p>
          <Issues project={p} />
          <div className="destinations">
            <External project={p} />
            {p.images.length > 0 && (
              <a
                className="under"
                href={p.images[slide]}
                target="_blank"
                rel="noreferrer"
              >
                Full-size image <Maximize2 size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
function Archive({ open }) {
  const [filter, set] = useState("All");
  const list = projects.filter(
    (p) =>
      filter === "All" ||
      p.category === filter ||
      (filter === "Motion" && p.motion),
  );
  return (
    <section id="archive">
      <h2>Project archive</h2>
      <div className="filters">
        {categories.map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => set(c)}>
            {c}
          </button>
        ))}
      </div>
      <span className="sr" role="status">
        {list.length} projects shown
      </span>
      <div className="grid">
        {list.map((p) => (
          <button className="tile" key={p.slug} onClick={() => open(p, list)}>
            {p.images.length ? (
              <img src={p.images[0]} alt="" loading="lazy" />
            ) : (
              <span className="tools">{p.tools}</span>
            )}
            <span className="row">
              {p.title}
              <Plus size={20} />
            </span>
            <small>
              {p.category}
              {p.motion ? " · Motion" : ""}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
function App() {
  const [selection, select] = useState(null);
  const open = (p, list = projects) => select({ list, index: list.indexOf(p) });
  return (
    <MotionProvider viewing={!!selection}>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <header>
        <a href="#home" className="name">
          <Mark />
          Adil Khodabacchus
        </a>
        <nav>
          <a href="#projects">Work</a>
          <a href="#archive">Archive</a>
          <a href="#about">About</a>
        </nav>
        <a className="under" href="#contact">
          Get in touch <ArrowUpRight size={19} />
        </a>
      </header>
      <main>
        <section id="home">
          <div className="intro">
            <h1>
              Graphic
              <br />
              Designer<span>.</span>
            </h1>
            <p>
              I’m Adil, a graphic designer based in Mauritius. I create visual
              identities and publications, and design and code websites.
            </p>
            <a className="cta" href="#projects">
              Selected work <ArrowDown size={20} />
            </a>
          </div>
          <Gallery open={open} stack />
        </section>
        <section id="projects">
          <div className="row">
            <h2>Selected work</h2>
            <a className="under" href="#archive">
              All projects <ArrowDown size={18} />
            </a>
          </div>
          <div className="features">
            {[cisd, ventra].map((p) => (
              <article key={p.slug}>
                <button
                  className="art"
                  onClick={() => open(p)}
                  aria-label={"Inspect " + p.title}
                >
                  <img src={p.images[0]} alt={p.title} />
                </button>
                <h3>
                  <button className="row" onClick={() => open(p)}>
                    {p.title}
                    <Plus />
                  </button>
                </h3>
                <strong>{p.category}</strong>
                <p>{p.body}</p>
                <Issues project={p} />
                {p.url ? (
                  <External project={p} />
                ) : (
                  <button className="under" onClick={() => open(p)}>
                    View both vehicles <Plus size={18} />
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
        <section className="collection">
          <div>
            <h2>
              Deskmat
              <br />
              collection
            </h2>
            <p>
              From the amber fields of Honey to the night sky of Delta, explore
              eleven studies in colour for the space beneath a keyboard.
            </p>
            <button
              className="under"
              onClick={() =>
                open(
                  mats[0],
                  mats.filter((m) => m.motion),
                )
              }
            >
              Explore three motion studies <ArrowRight size={18} />
            </button>
          </div>
          <Gallery open={open} />
        </section>
        <Archive open={open} />
        <section id="about">
          <h2>About me</h2>
          <div>
            <h3>Adil Khodabacchus</h3>
            <p>
              <Globe2 size={18} /> Mauritius
            </p>
            <p>
              My design work spans graphic design at Explorateur, government
              communications at the Ministry of Finance, and digital content and
              business design at AKB Contracting and SAI Vision Services.
            </p>
            <p>
              I also work in operations management and hold a BSc (Hons) in
              Software Engineering from the University of Mauritius. That
              background helps me take a design through to a working website or
              automate the steps between preparing an image and publishing it.
            </p>
            <strong>Design toolkit</strong>
            <p>
              Adobe Photoshop, Illustrator and InDesign, advanced PowerPoint
              presentation design, Canva and video editing.
            </p>
          </div>
        </section>
      </main>
      <footer id="contact">
        <h2>Get in touch</h2>
        <a className="under" href="mailto:akbcontractingltd@gmail.com">
          akbcontractingltd@gmail.com <ArrowUpRight />
        </a>
        <a className="under" href="https://wa.me/23058081186">
          WhatsApp +230 5808 1186 <ArrowUpRight />
        </a>
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
      {selection && <Viewer selection={selection} close={() => select(null)} />}
    </MotionProvider>
  );
}
createRoot(document.getElementById("root")).render(<App />);

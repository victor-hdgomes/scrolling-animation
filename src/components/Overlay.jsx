import { Scroll, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useState } from "react";

const LINKEDIN_URL = "https://www.linkedin.com/in/victor-hdgomes/";
const GITHUB_URL = "https://github.com/victor-hdgomes";

const Section = ({ right, opacity, children }) => {
  return (
    <section
      className={`h-screen w-screen flex items-center px-6 md:px-16 ${
        right ? "justify-end" : "justify-start"
      }`}
      style={{ opacity }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/60 bg-white/75 p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl md:p-10">
        {children}
      </div>
    </section>
  );
};

const Title = ({ children }) => (
  <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
    {children}
  </h1>
);

const Subtitle = ({ children }) => (
  <p className="mt-2 text-slate-500">{children}</p>
);

const Label = ({ children }) => (
  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
    {children}
  </p>
);

const Pill = ({ children }) => (
  <li className="rounded-full bg-slate-900/5 px-3 py-1 text-sm text-slate-700 ring-1 ring-inset ring-slate-900/10">
    {children}
  </li>
);

const Pills = ({ items }) => (
  <ul className="mt-3 flex flex-wrap gap-2">
    {items.map((item) => (
      <Pill key={item}>{item}</Pill>
    ))}
  </ul>
);

const ScrollCue = () => (
  <div className="mt-8 flex items-center gap-2 text-slate-400">
    <span className="animate-bounce text-lg leading-none">↓</span>
    <span className="text-xs uppercase tracking-[0.18em]">Scroll</span>
  </div>
);

export const Overlay = () => {
  const scroll = useScroll();
  const [opacityFirstSection, setOpacityFirstSection] = useState(1);
  const [opacitySecondSection, setOpacitySecondSection] = useState(1);
  const [opacityLastSection, setOpacityLastSection] = useState(1);

  useFrame(() => {
    setOpacityFirstSection(1 - scroll.range(0, 1 / 3));
    setOpacitySecondSection(scroll.curve(1 / 3, 1 / 3));
    setOpacityLastSection(scroll.range(2 / 3, 1 / 3));
  });

  return (
    <Scroll html>
      <div className="w-screen">
        <Section opacity={opacityFirstSection}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Brasília · Brazil
          </p>
          <Title>Victor Hugo</Title>
          <Subtitle>
            Software Engineer building fast, scalable web applications.
          </Subtitle>
          <ul className="mt-6 space-y-2 text-slate-700">
            <li className="flex gap-3">
              <span aria-hidden="true">⚛️</span>
              <span>Interfaces with React &amp; Next.js</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true">🧩</span>
              <span>Full-stack features, end to end</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true">📈</span>
              <span>Architecture that holds up at scale</span>
            </li>
          </ul>
          <ScrollCue />
        </Section>

        <Section right opacity={opacitySecondSection}>
          <Title>Skillset</Title>
          <Subtitle>Frontend heavy, full-stack minded.</Subtitle>
          <Label>Frontend</Label>
          <Pills items={["React", "Next.js", "TypeScript", "Tailwind CSS"]} />
          <Label>Backend &amp; Cloud</Label>
          <Pills
            items={["Node.js", "Microservices", "Azure SQL", "Cosmos DB"]}
          />
          <ScrollCue />
        </Section>

        <Section opacity={opacityLastSection}>
          <Title>Let's connect</Title>
          <Subtitle>
            Open to talk about frontend, architecture and 3D on the web.
          </Subtitle>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700"
            >
              <span className="font-medium">LinkedIn</span>
              <span className="text-slate-300">victor-hdgomes ↗</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl px-5 py-3 text-slate-700 ring-1 ring-inset ring-slate-900/15 transition hover:bg-slate-900/5"
            >
              <span className="font-medium">GitHub</span>
              <span className="text-slate-400">victor-hdgomes ↗</span>
            </a>
          </div>
        </Section>
      </div>
    </Scroll>
  );
};

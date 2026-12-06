import { Scroll, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useState } from "react";

const LINKEDIN_URL = "https://www.linkedin.com/in/victor-hdgomes/";

const Section = (props) => {
  return (
    <section
      className={`h-screen flex flex-col justify-center p-10 ${
        props.right ? "items-end" : "items-start"
      }`}
      style={{
        opacity: props.opacity,
      }}
    >
      <div className="w-1/2 flex items-center justify-center">
        <div className="max-w-sm w-full">
          <div className="bg-white rounded-lg px-8 py-12">{props.children}</div>
        </div>
      </div>
    </section>
  );
};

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
          <h1 className="font-semibold font-serif text-2xl">
            Hello, I'm Victor Hugo
          </h1>
          <p className="text-gray-500">
            Software Engineer based in Brazil 🇧🇷
          </p>
          <p className="mt-3">I build:</p>
          <ul className="leading-9">
            <li>⚛️ Web apps with React & Next.js</li>
            <li>🧩 Full-stack features end to end</li>
            <li>📈 Systems that scale</li>
          </ul>
          <p className="animate-bounce mt-6">↓</p>
        </Section>
        <Section right opacity={opacitySecondSection}>
          <h1 className="font-semibold font-serif text-2xl">
            Here are my skillsets 🔥
          </h1>
          <p className="text-gray-500">Frontend heavy, full-stack minded</p>
          <p className="mt-3">
            <b>Frontend 🚀</b>
          </p>
          <ul className="leading-9">
            <li>React</li>
            <li>Next.js</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
          </ul>
          <p className="mt-3">
            <b>Backend & Cloud 🔬</b>
          </p>
          <ul className="leading-9">
            <li>Node.js</li>
            <li>Microservices</li>
            <li>Azure SQL & Cosmos DB</li>
            <li>NoSQL</li>
          </ul>
          <p className="animate-bounce mt-6">↓</p>
        </Section>
        <Section opacity={opacityLastSection}>
          <h1 className="font-semibold font-serif text-2xl">
            🤙 Let's connect?
          </h1>
          <p className="text-gray-500">
            Open to talk about frontend, architecture and 3D on the web
          </p>
          <p className="mt-6 p-3 bg-slate-200 rounded-lg">
            💼{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              linkedin.com/in/victor-hdgomes
            </a>
          </p>
        </Section>
      </div>
    </Scroll>
  );
};

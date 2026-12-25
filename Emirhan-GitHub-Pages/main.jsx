import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import Globe from "./Globe";
import "./style.css";
const email = "emirhanuzun936@gmail.com";
const items = [
  [
    "OrbitLink",
    "Full-stack development",
    "Java · Spring Boot · React · PostgreSQL",
    "I built a storefront for satellite ground station services. Customers can browse services, place orders and track purchases.",
    "I built the frontend and backend independently. Spring Security verifies Firebase tokens, and the backend checks admin permissions. Checkout reserves stock and records the order in a single database transaction. I tested the Docker-based PostgreSQL setup on macOS and Windows.",
  ],
  [
    "NeuralCore",
    "AI infrastructure",
    "C++ · CMake",
    "I’m building a small inference engine to explore how neural networks run on resource-constrained hardware.",
    "I started with a CPU reference for weighted sums and ReLU activation. My tests check results with a floating-point tolerance of 0.000001. The next step is to compare a CUDA implementation against the same test cases.",
  ],
  [
    "ArelvexOS",
    "Operating systems",
    "Linux · QEMU · OVMF",
    "I’m exploring how a Linux desktop can use less battery power during browsing, video playback and PDF reading.",
    "I defined the system architecture and security goals, then set up Debian in WSL2 for UEFI testing with QEMU and OVMF. My next milestone is to measure power use on a laptop under repeatable workloads.",
  ],
  [
    "Orbital Simulator",
    "Scientific computing",
    "Python · VPython",
    "I modeled satellite motion in 3D and displayed live altitude and velocity as each satellite moved.",
    "The simulator uses two-body gravity to update each satellite independently. Multiple satellites can share the same view, making it easier to compare trajectories and observe how speed changes with altitude.",
  ],
  [
    "Tumor Classification",
    "Machine learning",
    "Python · scikit-learn · NumPy",
    "I compared six classifiers on the Wisconsin breast cancer dataset and measured their performance on held-out samples.",
    "I used stratified splits and three validation seeds to select a scaled KNN model with seven neighbors. It classified 111 of 114 test samples correctly, with 97.37% accuracy and a ROC AUC of 0.989. The three missed malignant cases are an important limitation of this coursework experiment.",
  ],
];
function Diagram({ i }) {
  return (
    <svg
      viewBox="0 0 360 175"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
    >
      {i === 0 ? (
        <g transform="translate(180 88) rotate(-23)">
          {Array.from({ length: 13 }, (_, j) => (
            <ellipse
              key={j}
              rx="71"
              ry="29"
              transform={"rotate(" + j * 14 + ")"}
              opacity=".52"
            />
          ))}
          <ellipse rx="148" ry="38" />
          <circle cx="127" cy="-20" r="5" fill="currentColor" />
        </g>
      ) : i === 1 ? (
        <g>
          {[0, 1, 2].flatMap((j) =>
            Array.from({ length: 6 }, (_, k) =>
              Array.from({ length: 6 }, (_, l) => (
                <path
                  key={j + "-" + k + "-" + l}
                  opacity=".25"
                  d={
                    "M" +
                    (60 + 80 * j) +
                    " " +
                    (30 + 23 * k) +
                    "l80 " +
                    23 * (l - k)
                  }
                />
              )),
            ),
          )}
          {Array.from({ length: 24 }, (_, j) => (
            <circle
              key={j}
              cx={60 + 80 * Math.floor(j / 6)}
              cy={30 + 23 * (j % 6)}
              r="4"
              fill="currentColor"
            />
          ))}
        </g>
      ) : i === 2 ? (
        <g>
          {Array.from({ length: 8 }, (_, j) => (
            <path
              key={j}
              d="M180 13L286 57 180 101 74 57Z"
              transform={"translate(0 " + j * 9 + ")"}
              opacity={1 - j * 0.09}
            />
          ))}
        </g>
      ) : i === 3 ? (
        <g>
          {Array.from({ length: 18 }, (_, j) => (
            <ellipse
              key={j}
              rx="112"
              ry="39"
              cx="180"
              cy="88"
              transform={"rotate(" + (j * 3 - 26) + " 140 88)"}
            />
          ))}
          <circle cx="140" cy="88" r="14" fill="currentColor" />
        </g>
      ) : (
        <g>
          {Array.from({ length: 220 }, (_, j) => (
            <circle
              key={j}
              r="2"
              fill="currentColor"
              cx={180 + Math.sin(j * 85) * j * 0.51}
              cy={88 + Math.cos(j * 19) * j * 0.29}
            />
          ))}
          <path d="M90 160Q240 140 200 15" />
        </g>
      )}
    </svg>
  );
}
function App() {
  const dialog = useRef(),
    [selected, select] = useState(0),
    [open, toggle] = useState(false),
    p = items[selected];
  const resume = (
    <a className="btn" href="./Emirhan-Uzun-CV.pdf" download>
      <svg
        width="17"
        height="18"
        viewBox="0 0 20 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 1h9l5 5v15H3zM12 1v6h5M6 11h8M6 15h6" />
      </svg>
      Resume
    </a>
  );
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="brand" href="#home" aria-label="Emirhan Uzun home">
            <svg
              width="42"
              height="42"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
            >
              <circle cx="24" cy="24" r="15" />
              <ellipse
                cx="24"
                cy="24"
                rx="24"
                ry="7"
                transform="rotate(-34 24 24)"
                stroke="#ff793e"
              />
              <circle cx="40" cy="9" r="3" fill="#ff793e" stroke="none" />
            </svg>
            Emirhan Uzun
          </a>
          <nav className={open ? "show" : ""} onClick={() => toggle(false)}>
            {["Projects", "About", "Experience", "Contact"].map((x) => (
              <a key={x} href={"#" + x.toLowerCase()}>
                {x}
              </a>
            ))}
          </nav>
          {resume}
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section className="hero" id="home">
          <div className="intro">
            <small>
              <b />
              Available for internships
            </small>
            <h1>
              Emirhan Uzun<span>.</span>
            </h1>
            <h2>Computer Engineering Student</h2>
            <p>
              I build software for systems, AI and space applications, from
              neural network components to satellite simulations.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                View projects
              </a>
              <a className="btn" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
          <Globe />
        </section>
        <section id="projects">
          <h2>
            Selected projects<span>.</span>
          </h2>
          <div className="cards">
            {items.map(([title, type, tech, desc], i) => (
              <button
                key={title}
                onClick={() => {
                  select(i);
                  dialog.current.showModal();
                }}
              >
                <Diagram i={i} />
                <div>
                  <small>{type}</small>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <strong>
                    View project <span>＋</span>
                  </strong>
                </div>
              </button>
            ))}
          </div>
        </section>
        <section id="about">
          <h2>
            About me<span>.</span>
          </h2>
          <div className="split">
            <p>
              I’m a third-year Computer Engineering student at Istanbul Topkapı
              University, expecting to graduate in 2028. I like working close to
              the hardware and understanding where computing time and energy go.
              My current focus is C++ and Linux. Longer term, I want to apply
              those skills to spacecraft software.
            </p>
            <div>
              {[
                ["Languages", "C, C++, Python, Java, SQL"],
                ["Systems", "Linux, WSL2, QEMU, Docker, Git"],
                ["Web", "React, Spring Boot, PostgreSQL"],
                ["Data", "NumPy, pandas, scikit-learn"],
              ].map(([a, b]) => (
                <p key={a}>
                  <strong>{a}</strong>
                  {b}
                </p>
              ))}
            </div>
          </div>
        </section>
        <section id="experience">
          <h2>
            Experience<span>.</span>
          </h2>
          <div className="split">
            <div>
              <h3>GAP · Marka Mağazacılık</h3>
              <small>Retail operations · 2024 – 2026</small>
            </div>
            <p>
              I worked with customers and teammates on the shop floor, learning
              to ask clear questions, coordinate tasks and communicate under
              time pressure.
            </p>
          </div>
        </section>
        <section id="contact">
          <h2>
            Get in touch<span>.</span>
          </h2>
          <p>
            I’m based in Istanbul and open to internships and part-time
            engineering roles.
          </p>
          <a href={"mailto:" + email}>{email}</a>
        </section>
      </main>
      <dialog
        aria-labelledby="title"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            aria-label="Close project"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
          <small>{p[1]}</small>
          <h2 id="title">{p[0]}</h2>
          <strong>{p[2]}</strong>
          <p>{p[3]}</p>
          <p>{p[4]}</p>
          {selected === 0 && (
            <a
              className="btn"
              href="https://github.com/SouthSideDrip/OrbitLink"
            >
              View on GitHub
            </a>
          )}
        </article>
      </dialog>
    </>
  );
}
createRoot(document.querySelector("#root")).render(<App />);

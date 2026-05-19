import { useState, useEffect } from "react";

const projects = [
  {
    id: "01",
    title: "QR Attendance System",
    desc: "QR-based attendance management with authentication, database integration, and real-time tracking dashboard.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    icon: "⬡",
  },
  {
    id: "02",
    title: "Arduino EVM with RFID & OpenCV",
    desc: "Electronic voting machine using Arduino, RFID authentication, and OpenCV-based biometric voter verification.",
    tech: ["Arduino", "Python", "OpenCV", "RFID RC522"],
    icon: "◈",
  },
  {
    id: "03",
    title: "Radar Visualization System",
    desc: "Real-time radar display using ultrasonic sensors and servo motors with custom Processing(Java) visualizer.",
    tech: ["Arduino", "Java", "HC-SR04"],
    icon: "◎",
  },
  {
    id: "04",
    title: "Data Analytics Practice",
    desc: "End-to-end data analysis pipeline on real-world datasets — wrangling, EDA, visualization and insights.",
    tech: ["Python", "Pandas", "SQL"],
    icon: "▣",
  },
];

const skills = [
  { name: "Python", level: 85 },
  { name: "SQL", level: 78 },
  { name: "Pandas", level: 75 },
  { name: "C++", level: 65 },
  { name: "Arduino", level: 82 },
  { name: "OpenCV", level: 60 },
  { name: "HTML/CSS/JS", level: 72 },
  { name: "GitHub", level: 80 },
  { name: "Tableau", level: 55 },
];

function AnimatedBar({ level, delay }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(level), delay);
    return () => clearTimeout(t);
  }, [level, delay]);
  return (
    <div style={{
      height: "3px",
      background: "#1a1a1a",
      borderRadius: "2px",
      overflow: "hidden",
      marginTop: "6px"
    }}>
      <div style={{
        height: "100%",
        width: `${width}%`,
        background: "linear-gradient(90deg, #c8f135, #a8d420)",
        borderRadius: "2px",
        transition: "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)"
      }} />
    </div>
  );
}

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e) => setHovered(!!e.target.closest("a, button, .hoverable"));
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);
  return (
    <div style={{
      position: "fixed",
      left: pos.x,
      top: pos.y,
      width: hovered ? "40px" : "12px",
      height: hovered ? "40px" : "12px",
      borderRadius: "50%",
      background: hovered ? "transparent" : "#c8f135",
      border: hovered ? "1.5px solid #c8f135" : "none",
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
      transition: "width 0.3s, height 0.3s, background 0.3s",
      zIndex: 9999,
      mixBlendMode: "difference"
    }} />
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleProjects, setVisibleProjects] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      projects.forEach((_, i) => {
        setTimeout(() => {
          setVisibleProjects(prev => [...prev, i]);
        }, i * 150);
      });
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <Cursor />

      {/* Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { cursor: none; }
        ::selection { background: #c8f135; color: #000; }

        .nav-link {
          position: relative;
          color: #888;
          text-decoration: none;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
          transition: color 0.3s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #c8f135;
          transition: width 0.3s;
        }
        .nav-link:hover { color: #c8f135; }
        .nav-link:hover::after { width: 100%; }

        .project-card {
          border: 1px solid #1f1f1f;
          border-radius: 2px;
          padding: 32px;
          transition: border-color 0.3s, transform 0.3s;
          cursor: default;
        }
        .project-card:hover {
          border-color: #c8f135;
          transform: translateY(-4px);
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #c8f135;
          color: #000;
          text-decoration: none;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 14px 28px;
          border: none;
          border-radius: 2px;
          cursor: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(200,241,53,0.3);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #c8f135;
          text-decoration: none;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 13px 27px;
          border: 1px solid #c8f135;
          border-radius: 2px;
          cursor: none;
          transition: background 0.2s, color 0.2s;
        }
        .btn-secondary:hover {
          background: #c8f135;
          color: #000;
        }

        @media (max-width: 768px) {
          body { cursor: auto; }
        }
      `}</style>

      <div style={{
        background: "#080808",
        color: "#e8e8e8",
        minHeight: "100vh",
        fontFamily: "'Syne', sans-serif",
      }}>

        {/* NAV */}
        <nav style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "24px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(8,8,8,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #111"
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "13px",
            fontWeight: "700",
            letterSpacing: "0.12em",
            color: "#c8f135"
          }}>
            AG<span style={{ color: "#444" }}>_FOLIO</span>
          </div>
          <div style={{ display: "flex", gap: "40px" }}>
            {navItems.map(item => (
              <button key={item} onClick={() => scrollTo(item)}
                style={{
                  background: "none", border: "none", cursor: "none",
                  color: "#888", fontFamily: "'Space Mono', monospace",
                  fontSize: "12px", letterSpacing: "0.08em",
                  transition: "color 0.3s"
                }}
                className="nav-link hoverable"
                onMouseEnter={e => e.target.style.color = "#c8f135"}
                onMouseLeave={e => e.target.style.color = "#888"}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>

        {/* HERO */}
        <section id="home" style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "120px 48px 80px",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Background grid */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            opacity: 0.3
          }} />

          {/* Accent orb */}
          <div style={{
            position: "absolute",
            right: "10%",
            top: "20%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,241,53,0.06) 0%, transparent 70%)",
            pointerEvents: "none"
          }} />

          <div style={{ maxWidth: "900px", position: "relative", zIndex: 1 }}>
            {/* Eyebrow */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "32px"
            }}>
              <div style={{ width: "32px", height: "1px", background: "#c8f135" }} />
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "#c8f135"
              }}>B.TECH CS (DATA SCIENCE) · VIT CHENNAI</span>
            </div>

            <h1 style={{
              fontSize: "clamp(56px, 10vw, 120px)",
              fontWeight: "800",
              lineHeight: "0.92",
              letterSpacing: "-0.03em",
              marginBottom: "48px"
            }}>
              Abhay<br />
              <span style={{ color: "#333", WebkitTextStroke: "1px #444" }}>Gupta</span>
            </h1>

            <p style={{
              fontSize: "18px",
              color: "#666",
              lineHeight: "1.7",
              maxWidth: "500px",
              marginBottom: "48px",
              fontWeight: "400"
            }}>
              CS undergrad specialising in Data Science at VIT Chennai —
              passionate about data analytics, machine learning, and building things that matter.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <a href="https://github.com/guptabhay158-cloud" target="_blank"
                className="btn-primary hoverable">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/abhay-gupta-0a5208246/" target="_blank"
                className="btn-secondary hoverable">
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div style={{
            position: "absolute",
            bottom: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              color: "#444"
            }}>SCROLL</span>
            <div style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(#444, transparent)",
              animation: "scroll-pulse 2s ease-in-out infinite"
            }} />
            <style>{`
              @keyframes scroll-pulse {
                0%, 100% { opacity: 0.3; transform: scaleY(0.8); transform-origin: top; }
                50% { opacity: 1; transform: scaleY(1); }
              }
            `}</style>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" style={{ padding: "120px 48px", borderTop: "1px solid #111" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            <div>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "#c8f135",
                marginBottom: "24px",
                display: "flex", alignItems: "center", gap: "12px"
              }}>
                <div style={{ width: "32px", height: "1px", background: "#c8f135" }} />
                ABOUT ME
              </div>
              <h2 style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: "800",
                letterSpacing: "-0.02em",
                lineHeight: "1.05",
                marginBottom: "32px"
              }}>
                Data-driven.<br />
                <span style={{ color: "#c8f135" }}>Problem solver.</span>
              </h2>
              <p style={{ color: "#666", lineHeight: "1.8", fontSize: "16px", marginBottom: "24px" }}>
                I'm a B.Tech Computer Science student specialising in Data Science at VIT Chennai,
                graduating in 2028. I enjoy building practical tech projects — from data pipelines
                to hardware prototypes — with a focus on things that actually solve problems.
              </p>
              <p style={{ color: "#666", lineHeight: "1.8", fontSize: "16px" }}>
                Currently deepening my skills in data analytics with Python, SQL, and Pandas —
                while sharpening my DSA and problem-solving fundamentals. Always building, always learning.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {[
                { label: "University", value: "VIT Chennai" },
                { label: "Degree", value: "B.Tech CSE · Data Science" },
                { label: "Graduating", value: "2028" },
                { label: "Currently Learning", value: "Python · SQL · Pandas · DSA" },
                { label: "Status", value: "Open to opportunities" },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "20px 0",
                  borderBottom: "1px solid #111"
                }}>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "11px",
                    color: "#444",
                    letterSpacing: "0.08em"
                  }}>{label.toUpperCase()}</span>
                  <span style={{ fontSize: "14px", color: "#aaa", textAlign: "right", maxWidth: "55%" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ padding: "120px 48px", borderTop: "1px solid #111", background: "#050505" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.2em",
              color: "#c8f135",
              marginBottom: "24px",
              display: "flex", alignItems: "center", gap: "12px"
            }}>
              <div style={{ width: "32px", height: "1px", background: "#c8f135" }} />
              SKILLS
            </div>
            <h2 style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              marginBottom: "64px"
            }}>Tools of the trade.</h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "32px"
            }}>
              {skills.map((skill, i) => (
                <div key={skill.name} className="hoverable">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontSize: "15px", fontWeight: "600" }}>{skill.name}</span>
                    <span style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "11px",
                      color: "#c8f135"
                    }}>{skill.level}%</span>
                  </div>
                  <AnimatedBar level={skill.level} delay={i * 100 + 500} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: "120px 48px", borderTop: "1px solid #111" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.2em",
              color: "#c8f135",
              marginBottom: "24px",
              display: "flex", alignItems: "center", gap: "12px"
            }}>
              <div style={{ width: "32px", height: "1px", background: "#c8f135" }} />
              PROJECTS
            </div>
            <h2 style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              marginBottom: "64px"
            }}>Selected work.</h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(480px, 1fr))", gap: "2px" }}>
              {projects.map((project, i) => (
                <div key={project.id}
                  className="project-card hoverable"
                  style={{
                    opacity: visibleProjects.includes(i) ? 1 : 0,
                    transform: visibleProjects.includes(i) ? "translateY(0)" : "translateY(20px)",
                    transition: "opacity 0.6s ease, transform 0.6s ease, border-color 0.3s"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
                    <span style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "11px",
                      color: "#333",
                      letterSpacing: "0.1em"
                    }}>{project.id}</span>
                    <span style={{ fontSize: "24px", color: "#c8f135", lineHeight: 1 }}>{project.icon}</span>
                  </div>

                  <h3 style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    letterSpacing: "-0.01em",
                    marginBottom: "16px",
                    lineHeight: "1.2"
                  }}>{project.title}</h3>

                  <p style={{
                    color: "#555",
                    lineHeight: "1.7",
                    fontSize: "14px",
                    marginBottom: "28px"
                  }}>{project.desc}</p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {project.tech.map(t => (
                      <span key={t} style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "10px",
                        letterSpacing: "0.06em",
                        color: "#555",
                        border: "1px solid #222",
                        borderRadius: "2px",
                        padding: "4px 10px"
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{
          padding: "120px 48px",
          borderTop: "1px solid #111",
          background: "#050505",
          textAlign: "center"
        }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.2em",
              color: "#c8f135",
              marginBottom: "24px",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "12px"
            }}>
              <div style={{ width: "32px", height: "1px", background: "#c8f135" }} />
              CONTACT
              <div style={{ width: "32px", height: "1px", background: "#c8f135" }} />
            </div>

            <h2 style={{
              fontSize: "clamp(40px, 7vw, 80px)",
              fontWeight: "800",
              letterSpacing: "-0.03em",
              lineHeight: "1",
              marginBottom: "32px"
            }}>
              Let's<br /><span style={{ color: "#c8f135" }}>connect.</span>
            </h2>

            <p style={{ color: "#555", fontSize: "16px", lineHeight: "1.7", marginBottom: "32px" }}>
              Open to internships, collaborations, and interesting projects.
              Reach out via email, GitHub, or LinkedIn.
            </p>

            <a href="mailto:guptabhay158@gmail.com" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "'Space Mono', monospace",
              fontSize: "14px",
              color: "#c8f135",
              textDecoration: "none",
              letterSpacing: "0.04em",
              marginBottom: "40px",
              padding: "12px 24px",
              border: "1px solid #1f1f1f",
              borderRadius: "2px",
              transition: "border-color 0.3s, background 0.3s"
            }}
              className="hoverable"
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#c8f135"; e.currentTarget.style.background = "rgba(200,241,53,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#1f1f1f"; e.currentTarget.style.background = "transparent"; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c8f135" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              guptabhay158@gmail.com
            </a>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://github.com/guptabhay158-cloud" target="_blank" className="btn-primary hoverable">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/abhay-gupta-0a5208246/" target="_blank" className="btn-secondary hoverable">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{
          borderTop: "1px solid #111",
          padding: "32px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            color: "#333",
            letterSpacing: "0.1em"
          }}>ABHAY GUPTA © 2025</span>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            color: "#333",
            letterSpacing: "0.1em"
          }}>BUILT WITH REACT</span>
        </footer>
      </div>
    </>
  );
}

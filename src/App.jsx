import './GlobalStyles.css';
import { useState, useEffect, useRef } from "react";

const TICKER_MESSAGES = [
  "⚠ DISSIDENTS AND REBELS WILL BE ELIMINATED WITHOUT MERCY — LOYALTY TO THE EMPIRE IS MANDATORY",
  "★ THE EMPIRE CALLS — EVERY ABLE BODY IS NEEDED ON THE FRONT",
  "⚠ PRODUCTION TARGETS EXCEEDED IN LEVEL 79 — WORKERS ARE THE BACKBONE OF VICTORY",
  "★ NEW TROOPERS NEEDED: INFANTRY, ARTILLERY, SIGNALS — SIGN UP TODAY",
  "⚠ RATION CARDS DISTRIBUTED AT WORKER DISTRICTS — BRING YOUR HOLOCARDS",
  "★ DURASTEEL OUTPUT UP 340% — THE FACTORIES NEVER SLEEP AND NEITHER SHOULD YOU",
  "⚠ TRAITORS WILL BE FOUND AND REPORTED FOR SUSPICIOUS ACTIVITY — LOYALTY IS NON-NEGOTIABLE",
  "★ VICTORY IS FORGED BY IRON WILL AND COLLECTIVE PURPOSE",
];

const POSTERS = [
  {
    id: 1,
    bg: "#1a0000",
    image: "/honor.jpg",
  },
  {
    id: 2,
    bg: "#0a0a0a",
    image: "/Nothing.jpg",
    
  },
  {
    id: 3,
    bg: "#1a0000",
    image: "/vader.jpg",
  },
  {
    id: 4,
    bg: "#0a0a0a",
    image: "/rebel.jpg",
  },
];

const MISSIONS = [
  {
    number: "01",
    title: "ENLIST",
    desc: "Register your name in the rolls of history. The idle citizen is a burden to the collective. The soldier is its salvation.",
    icon: "☉",
  },
  {
    number: "02",
    title: "TRAIN",
    desc: "12 standard months of rigorous conditioning will forge soft civilian flesh into hardened durasteel.",
    icon: "◈",
  },
  {
    number: "03",
    title: "SERVE",
    desc: "Deploy alongside your brethren in arms. Your post is wherever the Empire demands. No exceptions. No excuses.",
    icon: "★",
  },
  {
    number: "04",
    title: "PREVAIL",
    desc: "Victory is the only acceptable outcome. Those who fight with conviction do not know the meaning of defeat.",
    icon: "⚑",
  },
];

function GrainOverlay() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
        opacity: 0.07,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "180px 180px",
      }}
    />
  );
}

function HalftonePattern() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)`,
        backgroundSize: "14px 14px",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

function PropagandaTicker() {
  const [position, setPosition] = useState(0);
  const textRef = useRef(null);
  const full = TICKER_MESSAGES.join("   ◆   ");

  useEffect(() => {
    let frame;
    let pos = 0;
    const speed = 0.6;
    const animate = () => {
      if (textRef.current) {
        const width = textRef.current.scrollWidth / 2;
        pos += speed;
        if (pos >= width) pos = 0;
        textRef.current.style.transform = `translateX(-${pos}px)`;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      style={{
        background: "#cc0000",
        borderTop: "3px solid #fff",
        borderBottom: "3px solid #fff",
        overflow: "hidden",
        padding: "10px 0",
        position: "relative",
        zIndex: 100,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "120px",
          background: "linear-gradient(to right, #cc0000, transparent)",
          zIndex: 2,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "120px",
          background: "linear-gradient(to left, #cc0000, transparent)",
          zIndex: 2,
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
        }}
      >
        <div
          ref={textRef}
          style={{
            display: "inline-block",
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(11px, 1.4vw, 14px)",
            letterSpacing: "0.12em",
            color: "#fff",
            willChange: "transform",
          }}
        >
          {full}&nbsp;&nbsp;&nbsp;◆&nbsp;&nbsp;&nbsp;{full}
        </div>
      </div>
    </div>
  );
}

function DiagonalStripe({ color = "#cc0000", opacity = 0.9, rotate = -4 }) {
  return (
    <div
      style={{
        position: "absolute",
        width: "140%",
        height: "60px",
        background: color,
        opacity,
        transform: `rotate(${rotate}deg)`,
        left: "-20%",
        pointerEvents: "none",
      }}
    />
  );
}

function PropagandaPoster({ poster }) {
  return (
    <div
      style={{
        background: poster.bg,
        backgroundImage: poster.image ? `url(${poster.image})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        border: "4px solid #cc0000",
        position: "relative",
        overflow: "hidden",
        aspectRatio: "3/4",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        cursor: "default",
        transition: "transform 0.2s, border-color 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03) rotate(-0.5deg)";
        e.currentTarget.style.borderColor = "#fff";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1) rotate(0deg)";
        e.currentTarget.style.borderColor = "#cc0000";
      }}
    >
      <HalftonePattern />

      {poster.shape === "diagonal" && (
        <>
          <div
            style={{
              position: "absolute",
              top: "15%",
              left: "-10%",
              width: "120%",
              height: "45%",
              background: "#cc0000",
              transform: "rotate(-12deg)",
              zIndex: 1,
              opacity: 0.85,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "10%",
              left: "-10%",
              width: "120%",
              height: "8px",
              background: "#fff",
              transform: "rotate(-12deg)",
              zIndex: 2,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "55%",
              left: "-10%",
              width: "120%",
              height: "8px",
              background: "#fff",
              transform: "rotate(-12deg)",
              zIndex: 2,
            }}
          />
        </>
      )}

      {poster.shape === "vertical" && (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "8px",
              height: "100%",
              background: "#cc0000",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "14px",
              top: 0,
              width: "8px",
              height: "100%",
              background: "#fff",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "8px",
              height: "100%",
              background: "#cc0000",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "14px",
              top: 0,
              width: "8px",
              height: "100%",
              background: "#fff",
              zIndex: 1,
            }}
          />
        </>
      )}

      <div
        style={{
          position: "relative",
          zIndex: 4,
          padding: "20px 16px 16px",
          background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)",
        }}
      >
        <div
          style={{
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(18px, 2.5vw, 28px)",
            color: "#fff",
            lineHeight: 1.1,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: "6px",
          }}
        >
          {poster.headline}
        </div>
        <div
          style={{
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 400,
            fontSize: "clamp(10px, 1.2vw, 13px)",
            color: "#cc0000",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {poster.subtext}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "#cc0000",
          zIndex: 5,
        }}
      />
    </div>
  );
}

function MissionCard({ mission, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#cc0000" : "#111",
        border: `3px solid ${hovered ? "#fff" : "#cc0000"}`,
        padding: "clamp(20px, 3vw, 32px)",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.25s ease",
        cursor: "default",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20px",
          right: "-10px",
          fontFamily: "'Oswald', Impact, sans-serif",
          fontWeight: 900,
          fontSize: "clamp(80px, 10vw, 120px)",
          color: hovered ? "rgba(255,255,255,0.08)" : "rgba(204,0,0,0.12)",
          lineHeight: 1,
          pointerEvents: "none",
          userSelect: "none",
          transition: "color 0.25s",
        }}
      >
        {mission.number}
      </div>

      <div
        style={{
          fontFamily: "'Oswald', Impact, sans-serif",
          fontWeight: 700,
          fontSize: "clamp(28px, 4vw, 44px)",
          color: hovered ? "#fff" : "#cc0000",
          lineHeight: 1,
          marginBottom: "4px",
          transition: "color 0.25s",
        }}
      >
        {mission.icon}
      </div>

      <div
        style={{
          fontFamily: "'Oswald', Impact, sans-serif",
          fontWeight: 700,
          fontSize: "clamp(16px, 2vw, 22px)",
          color: "#fff",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: "12px",
        }}
      >
        {mission.title}
      </div>

      <div
        style={{
          width: "40px",
          height: "3px",
          background: hovered ? "#fff" : "#cc0000",
          marginBottom: "16px",
          transition: "background 0.25s",
        }}
      />

      <p
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 300,
          fontSize: "clamp(12px, 1.4vw, 14px)",
          color: hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.65)",
          lineHeight: 1.7,
          letterSpacing: "0.04em",
          margin: 0,
          transition: "color 0.25s",
        }}
      >
        {mission.desc}
      </p>
    </div>
  );
}

function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try 
    {
      const response = await fetch(`${API_BASE_URL}/api/regi...`, 
      {
        method: 'POST',
        headers: 
        {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
        if (!response.ok) 
        {
          alert(`Enlistment failed: ${data.error || 'Unknown error'}`);
          return;
        }

        console.log('Recruit enrolled:', data);
        setSubmitted(true);

    } 
    catch (error) 
    { 
      console.error('Error:', error);
      alert('Network error. Is the server running on port 5000?');
    }
  };

  if (submitted) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "clamp(30px, 5vw, 60px) 20px",
          border: "4px solid #cc0000",
          background: "#0a0a0a",
        }}
      >
        <div
          style={{
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(20px, 2.5vw, 45px)",
            color: "#cc0000",
            letterSpacing: "0.08em",
            lineHeight: 1.1,
            marginBottom: "16px",
          }}
        >
          ★ REGISTERED ★
        </div>
        <p
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: "clamp(13px, 1.6vw, 16px)",
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "0.1em",
          }}
        >
          YOUR NAME HAS BEEN ADDED TO THE REGISTRY. AWAIT YOUR ORDERS.
        </p>
      </div>
    );
  }

  const inputStyle = {
    width: "100%",
    background: "#0a0a0a",
    border: "2px solid #333",
    borderTop: "none",
    borderLeft: "none",
    borderRight: "none",
    borderBottom: "2px solid #cc0000",
    padding: "14px 4px",
    color: "#fff",
    fontFamily: "'Oswald', sans-serif",
    fontWeight: 400,
    fontSize: "clamp(13px, 1.6vw, 16px)",
    letterSpacing: "0.08em",
    outline: "none",
    marginBottom: "24px",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    fontFamily: "'Oswald', sans-serif",
    fontWeight: 700,
    fontSize: "clamp(9px, 1.1vw, 11px)",
    color: "#cc0000",
    letterSpacing: "0.25em",
    textTransform: "uppercase",
    display: "block",
    marginBottom: "6px",
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <label style={labelStyle}>RECRUIT NAME</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
          placeholder="Enter your name"
        />

        <label style={labelStyle}>COMMUNICATION FREQUENCY</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
          placeholder="Enter your email"
        />

        <label style={labelStyle}>AGE</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          style={inputStyle}
          placeholder="Enter your age"
        />

        <button
          type="submit"
          style={{
            width: "100%",
            background: "#cc0000",
            border: "none",
            padding: "18px",
            color: "#fff",
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(10px, 1vw, 15px)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "background 0.2s, transform 0.1s",
            position: "relative",
            overflow: "hidden",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#e60000")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#cc0000")}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          ★ ENLIST TO FIGHT FOR THE EMPIRE ★
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://fonts.googleapis.com";
    document.head.appendChild(link);
    const link2 = document.createElement("link");
    link2.rel = "stylesheet";
    link2.href =
      "https://fonts.googleapis.com/css2?family=Oswald:wght@200;300;400;500;600;700&display=swap";
    document.head.appendChild(link2);

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        background: "#0d0d0d",
        minHeight: "100vh",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      <GrainOverlay />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0d0d0d; }
        ::placeholder { color: rgba(255,255,255,0.25); font-family: 'Oswald', sans-serif; letter-spacing: 0.08em; }
        @keyframes fadeUp { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.6; } }
        .hero-line { animation: fadeUp 0.8s ease both; }
        .hero-line:nth-child(1) { animation-delay: 0.1s; }
        .hero-line:nth-child(2) { animation-delay: 0.3s; }
        .hero-line:nth-child(3) { animation-delay: 0.5s; }
        .hero-line:nth-child(4) { animation-delay: 0.7s; }
        .poster-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
        .mission-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0; }
        @media (max-width: 600px) { .poster-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
      `}</style>

      {/* HEADER NAV */}
      <header
        style={{
          background: "#0a0a0a",
          borderBottom: "4px solid #cc0000",
          padding: "0 clamp(16px, 5vw, 60px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
          position: "sticky",
          top: 0,
          zIndex: 200,
        }}
      >
        <div
          style={{
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(14px, 2vw, 20px)",
            letterSpacing: "0.2em",
            color: "#cc0000",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span style={{ color: "#fff" }}></span> THE IMPERIAL BUREAU OF RECRUITMENT
        </div>
        <nav
          style={{
            display: "flex",
            gap: "clamp(16px, 3vw, 40px)",
            alignItems: "center",
          }}
        >
          {["MISSION", "POSTERS", "ENLIST"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                fontSize: "clamp(10px, 1.2vw, 12px)",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#cc0000")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
              }
            >
              {item}
            </a>
          ))}
          <button
            style={{
              background: "#cc0000",
              border: "none",
              padding: "8px 20px",
              color: "#fff",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(10px, 1.2vw, 12px)",
              letterSpacing: "0.2em",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#e60000")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#cc0000")}
          >
            ENLIST NOW
          </button>
        </nav>
      </header>

      {/* TICKER */}
      <PropagandaTicker />

      {/* HERO */}
      <section
        style={{
          position: "relative",
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          padding: "clamp(60px, 10vw, 120px) clamp(20px, 8vw, 120px)",
          overflow: "hidden",
        }}
      >
        <HalftonePattern />

        {/* Big background text */}
        <div
          style={{
            position: "absolute",
            right: "-5%",
            top: "50%",
            transform: `translateY(-50%) translateY(${scrollY * 0.15}px)`,
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(120px, 20vw, 260px)",
            color: "rgba(204,0,0,0.06)",
            lineHeight: 0.85,
            letterSpacing: "-0.02em",
            userSelect: "none",
            pointerEvents: "none",
            writingMode: "vertical-rl",
            textTransform: "uppercase",
          }}
        >
          ENLIST
        </div>

        {/* Diagonal accent bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "0",
            width: "12px",
            height: "60%",
            background: "#cc0000",
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "18px",
            top: "0",
            width: "4px",
            height: "40%",
            background: "rgba(255,255,255,0.3)",
            zIndex: 2,
          }}
        />

        <div style={{ position: "relative", zIndex: 3, maxWidth: "900px" }}>
          <div
            className="hero-line"
            style={{
              fontFamily: "'Oswald', Impact, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(11px, 1.4vw, 14px)",
              letterSpacing: "0.35em",
              color: "#cc0000",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "40px",
                height: "2px",
                background: "#cc0000",
              }}
            />
            IMPERIAL BUREAU OF RECRUITMENT RE-ESTABLISHED IN 3634 ATC
            <span
              style={{
                display: "inline-block",
                width: "40px",
                height: "2px",
                background: "#cc0000",
              }}
            />
          </div>

          <h1
            className="hero-line"
            style={{
              fontFamily: "'Oswald', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(52px, 11vw, 140px)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginBottom: "0",
            }}
          >
            <span style={{ color: "#fff", display: "block" }}>THE</span>
            <span
              style={{
                color: "#cc0000",
                display: "block",
                WebkitTextStroke: "2px #cc0000",
              }}
            >
              GALAXY
            </span>
            <span style={{ color: "#fff", display: "block" }}>NEEDS YOU</span>
          </h1>

          <div
            className="hero-line"
            style={{
              width: "100%",
              maxWidth: "600px",
              height: "6px",
              background: "#cc0000",
              margin: "28px 0",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
                width: "12px",
                height: "12px",
                background: "#fff",
              }}
            />
          </div>

          <p
            className="hero-line"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(14px, 2vw, 20px)",
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.1em",
              lineHeight: 1.6,
              maxWidth: "520px",
              marginBottom: "40px",
              textTransform: "uppercase",
            }}
          >
            One galaxy. One purpose. One will. The time of decadence is over and
            a new age of conquest has begun. Register today and join the
            billions who have already answered the call.
          </p>

          <div
            className="hero-line"
            style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
          >
            <a
              href="#enlist"
              style={{
                display: "inline-block",
                background: "#cc0000",
                color: "#fff",
                padding: "clamp(14px, 2vw, 18px) clamp(28px, 4vw, 48px)",
                fontFamily: "'Oswald', Impact, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(13px, 1.6vw, 17px)",
                letterSpacing: "0.25em",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "background 0.2s, transform 0.15s",
                animation: "pulse 2.5s ease-in-out infinite",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#e60000";
                e.currentTarget.style.animation = "none";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#cc0000";
                e.currentTarget.style.animation =
                  "pulse 2.5s ease-in-out infinite";
              }}
            >
              ★ ENLIST NOW ★
            </a>
            <a
              href="#mission"
              style={{
                display: "inline-block",
                background: "transparent",
                color: "#fff",
                padding: "clamp(14px, 2vw, 18px) clamp(28px, 4vw, 48px)",
                fontFamily: "'Oswald', Impact, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(13px, 1.6vw, 17px)",
                letterSpacing: "0.25em",
                textDecoration: "none",
                textTransform: "uppercase",
                border: "2px solid rgba(255,255,255,0.35)",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#fff";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
              }}
            >
              VIEW YOUR OBJECTIVES
            </a>
          </div>

          {/* Stats bar */}
          <div
            className="hero-line"
            style={{
              marginTop: "60px",
              display: "flex",
              gap: "clamp(24px, 5vw, 60px)",
              flexWrap: "wrap",
            }}
          >
            {[
              { n: "20 B", label: "ALREADY ENLISTED" },
              { n: "14700", label: "ACTIVE FRONTS" },
              { n: "∞", label: "THE COST OF DEFEAT" },
            ].map((s) => (
              <div key={s.n}>
                <div
                  style={{
                    fontFamily: "'Oswald', Impact, sans-serif",
                    fontWeight: 900,
                    fontSize: "clamp(28px, 4vw, 48px)",
                    color: "#cc0000",
                    lineHeight: 1,
                  }}
                >
                  {s.n}
                </div>
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 600,
                    fontSize: "clamp(9px, 1vw, 11px)",
                    color: "rgba(255,255,255,0.5)",
                    letterSpacing: "0.2em",
                    marginTop: "4px",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPAGANDA POSTERS SECTION */}
      <section
        id="posters"
        style={{
          background: "#111",
          padding: "clamp(60px, 8vw, 100px) clamp(20px, 6vw, 80px)",
          borderTop: "4px solid #cc0000",
          borderBottom: "4px solid #cc0000",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <HalftonePattern />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            marginBottom: "clamp(32px, 5vw, 60px)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(10px, 1.2vw, 12px)",
                letterSpacing: "0.3em",
                color: "#cc0000",
                marginBottom: "12px",
              }}
            >
              — IMPERIAL BUREAU OF RECRUITMENT —
            </div>
            <h2
              style={{
                fontFamily: "'Oswald', Impact, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(36px, 6vw, 80px)",
                lineHeight: 0.9,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
              }}
            >
              OFFICIAL
              <br />
              <span style={{ color: "#cc0000" }}>POSTERS</span>
            </h2>
          </div>
          <p
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(12px, 1.4vw, 15px)",
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.08em",
              maxWidth: "300px",
              lineHeight: 1.6,
              textTransform: "uppercase",
            }}
          >
            Distributed by order of the Imperial Security Bureau. Post in all public
            spaces. Removal is an act of sedition.
          </p>
        </div>
        <div className="poster-grid" style={{ position: "relative", zIndex: 2 }}>
          {POSTERS.map((poster) => (
            <PropagandaPoster key={poster.id} poster={poster} />
          ))}
        </div>
      </section>

      {/* SECOND TICKER (white on black) */}
      <div
        style={{
          background: "#0a0a0a",
          borderTop: "3px solid #fff",
          borderBottom: "3px solid #fff",
          overflow: "hidden",
          padding: "8px 0",
        }}
      >
        <div
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(9px, 1.2vw, 12px)",
            color: "rgba(255,255,255,0.35)",
            letterSpacing: "0.3em",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          ◆ &nbsp; IGNORANCE IS WEAKNESS &nbsp; ◆ &nbsp; KNOWLEDGE IS POWER
          &nbsp; ◆ &nbsp; THE GALAXY IS WATCHING &nbsp; ◆ &nbsp; GLORY BEFORE
          SELF &nbsp; ◆
        </div>
      </div>

      {/* MISSION OBJECTIVES */}
      <section
        id="mission"
        style={{
          padding: "clamp(60px, 8vw, 100px) clamp(20px, 6vw, 80px)",
          background: "#0d0d0d",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Big background star */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: "'Oswald', sans-serif",
            fontSize: "clamp(300px, 40vw, 600px)",
            color: "rgba(204,0,0,0.025)",
            pointerEvents: "none",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          ★
        </div>

        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(40px, 6vw, 72px)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(10px, 1.2vw, 12px)",
              letterSpacing: "0.3em",
              color: "#cc0000",
              marginBottom: "12px",
            }}
          >
            — YOUR PATH TO GLORY —
          </div>
          <h2
            style={{
              fontFamily: "'Oswald', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(40px, 7vw, 90px)",
              lineHeight: 0.9,
              textTransform: "uppercase",
            }}
          >
            MISSION
            <br />
            <span style={{ color: "#cc0000" }}>OBJECTIVES</span>
          </h2>
        </div>

        <div className="mission-grid" style={{ position: "relative", zIndex: 2 }}>
          {MISSIONS.map((m, i) => (
            <MissionCard key={m.number} mission={m} index={i} />
          ))}
        </div>
      </section>

      {/* QUOTE BANNER */}
      <section
        style={{
          background: "#cc0000",
          padding: "clamp(40px, 6vw, 72px) clamp(20px, 8vw, 120px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <HalftonePattern />
        <div
          style={{
            position: "absolute",
            left: "-40px",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "200px",
            color: "rgba(0,0,0,0.1)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          "
        </div>
        <blockquote
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <p
            style={{
              fontFamily: "'Oswald', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(22px, 4vw, 52px)",
              lineHeight: 1.1,
              color: "#fff",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            "SHOW NO MERCY TO THE REBELS. REMEMBER SCARIF AND ROOT OUT ALL THE REBELS IN SIGHT."
          </p>
          <cite
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "clamp(10px, 1.2vw, 13px)",
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              fontStyle: "normal",
            }}
          >
            — IMPERIAL FIELD MANUAL, VOLUME III, 3640 ATC —
          </cite>
        </blockquote>
      </section>

      {/* REGISTRATION SECTION */}
      <section
        id="enlist"
        style={{
          padding: "clamp(60px, 8vw, 100px) clamp(20px, 6vw, 80px)",
          background: "#0d0d0d",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "clamp(40px, 6vw, 80px)",
          alignItems: "start",
          borderTop: "4px solid #cc0000",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(10px, 1.2vw, 12px)",
              letterSpacing: "0.3em",
              color: "#cc0000",
              marginBottom: "12px",
            }}
          >
            — OFFICIAL ENLISTMENT FORM —
          </div>
          <h2
            style={{
              fontFamily: "'Oswald', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(36px, 6vw, 80px)",
              lineHeight: 0.9,
              textTransform: "uppercase",
              marginBottom: "24px",
            }}
          >
            ANSWER
            <br />
            <span style={{ color: "#cc0000" }}>THE CALL</span>
          </h2>
          <p
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(12px, 1.4vw, 15px)",
              color: "rgba(255,255,255,0.55)",
              letterSpacing: "0.08em",
              lineHeight: 1.7,
              textTransform: "uppercase",
              marginBottom: "32px",
              maxWidth: "380px",
            }}
          >
            Submission of this form constitutes voluntary enlistment into the
            Imperial Armed Forces. Your details will be held on record. Refusal
            to serve when called is punishable under Section 1138-A.
          </p>

          {/* Warning box */}
          <div
            style={{
              border: "2px solid rgba(204,0,0,0.4)",
              padding: "16px 20px",
              background: "rgba(204,0,0,0.06)",
            }}
          >
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(9px, 1vw, 11px)",
                letterSpacing: "0.2em",
                color: "#cc0000",
                marginBottom: "6px",
              }}
            >
              ⚠ NOTICE
            </div>
            <p
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 300,
                fontSize: "clamp(11px, 1.2vw, 13px)",
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "0.06em",
                lineHeight: 1.6,
              }}
            >
              ENLISTMENT QUOTAS FOR THIS QUARTER ARE 94% FILLED. LATE
              REGISTRANTS MAY BE ASSIGNED TO LESS FAVOURABLE POSTINGS.
            </p>
          </div>
        </div>

        <div>
          <RegistrationForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#0a0a0a",
          borderTop: "4px solid #cc0000",
          padding: "clamp(24px, 4vw, 40px) clamp(20px, 6vw, 80px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div
          style={{
            fontFamily: "'Oswald', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(16px, 2vw, 22px)",
            letterSpacing: "0.15em",
            color: "#cc0000",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          THE IMPERIAL BUREAU OF RECRUITMENT
        </div>
        <div
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(9px, 1vw, 11px)",
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          © 3634 ATC-3643 ATC IMPERIAL BUREAU OF RECRUITMENT — ALL RIGHTS
          RESERVED BY ORDER OF THE ISB
        </div>
        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          {["GLORY", "VICTORY", "SACRIFICE"].map((w) => (
            <span
              key={w}
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(8px, 1vw, 11px)",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.2)",
              }}
            >
              {w}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}

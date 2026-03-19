"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ------------------------------------------------------------------ */
/*  Animated Counter Hook                                              */
/* ------------------------------------------------------------------ */
function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return { count, ref };
}

/* ------------------------------------------------------------------ */
/*  Fade-in on scroll Hook                                             */
/* ------------------------------------------------------------------ */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

/* ------------------------------------------------------------------ */
/*  Matrix Rain Component                                              */
/* ------------------------------------------------------------------ */
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const chars = "01アイウエオカキクケコサシスセソ{}[]<>/=;:";
    const fontSize = 14;
    let columns: number;
    let drops: number[];

    function resize() {
      canvas!.width = canvas!.offsetWidth;
      canvas!.height = canvas!.offsetHeight;
      columns = Math.floor(canvas!.width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.random() * -100
      );
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      ctx!.fillStyle = "rgba(10, 10, 18, 0.08)";
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      ctx!.fillStyle = "#7c3aed55";
      ctx!.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx!.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas!.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page Component                                                */
/* ------------------------------------------------------------------ */
export default function DosCommunity() {
  /* ---- typing animation ---- */
  const fullText = "Помогаем помогать";
  const [typed, setTyped] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(iv);
    }, 60);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(iv);
  }, []);

  /* ---- mobile menu ---- */
  const [menuOpen, setMenuOpen] = useState(false);

  /* ---- parallax ---- */
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- 3D tilt ---- */
  const handleTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateY = ((x - midX) / midX) * 12;
    const rotateX = ((midY - y) / midY) * 12;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
  }, []);

  const resetTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  }, []);

  /* ---- counters ---- */
  const c1 = useCountUp(10);
  const c2 = useCountUp(1000);
  const c3 = useCountUp(500);
  const c4 = useCountUp(100);

  /* ---- fade-ins ---- */
  const fadeAbout = useFadeIn();
  const fadeProjects = useFadeIn();
  const fadeEvents = useFadeIn();
  const fadeCta = useFadeIn();
  const fadeStats = useFadeIn();

  return (
    <div className="min-h-screen bg-[#0a0a12] text-white overflow-x-hidden">
      {/* ============ INLINE KEYFRAME STYLES ============ */}
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(1.05); }
          66% { transform: translate(25px, -35px) scale(0.9); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, 50px) scale(1.15); }
        }
        @keyframes glow-border {
          0%, 100% { border-color: rgba(139, 92, 246, 0.3); box-shadow: 0 0 15px rgba(139, 92, 246, 0.1); }
          50% { border-color: rgba(217, 70, 239, 0.6); box-shadow: 0 0 30px rgba(217, 70, 239, 0.2); }
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .glow-card {
          animation: glow-border 3s ease-in-out infinite;
        }
        .tilt-card {
          transition: transform 0.15s ease-out;
          transform-style: preserve-3d;
        }
        .animated-gradient-bg {
          background: linear-gradient(135deg, #1e1b4b, #581c87, #0e1530, #4c1d95, #701a75);
          background-size: 400% 400%;
          animation: gradient-shift 8s ease infinite;
        }
        .fade-section {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .fade-section.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .timeline-line {
          position: relative;
        }
        .timeline-line::before {
          content: '';
          position: absolute;
          left: 29px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, #7c3aed, #d946ef, #06b6d4);
        }
      `}</style>

      {/* ============ NAV ============ */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0a0a12]/70 border-b border-white/5">
        <div className="flex items-center justify-between px-6 md:px-8 py-4 max-w-7xl mx-auto">
          <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Dos Community
          </span>
          <div className="hidden md:flex gap-8 text-sm text-gray-400">
            {[
              ["#about", "О нас"],
              ["#projects", "Проекты"],
              ["#events", "Мероприятия"],
              ["#contact", "Контакты"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="relative hover:text-white transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-gradient-to-r after:from-violet-500 after:to-fuchsia-500 after:transition-all after:duration-300"
              >
                {label}
              </a>
            ))}
          </div>
          {/* hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-4 px-6 pb-6 text-gray-300">
            {[
              ["#about", "О нас"],
              ["#projects", "Проекты"],
              ["#events", "Мероприятия"],
              ["#contact", "Контакты"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="py-2 border-b border-white/5 hover:text-violet-400 transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* parallax gradient layer */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-transparent to-fuchsia-900/30"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />

        {/* floating orbs */}
        <div
          className="orb w-[500px] h-[500px] bg-violet-600/30 top-[-10%] left-[-5%]"
          style={{ animation: "float1 12s ease-in-out infinite" }}
        />
        <div
          className="orb w-[400px] h-[400px] bg-fuchsia-600/20 bottom-[10%] right-[-5%]"
          style={{ animation: "float2 15s ease-in-out infinite" }}
        />
        <div
          className="orb w-[300px] h-[300px] bg-cyan-600/15 top-[40%] left-[50%]"
          style={{ animation: "float3 10s ease-in-out infinite" }}
        />
        <div
          className="orb w-[200px] h-[200px] bg-violet-500/20 top-[20%] right-[20%]"
          style={{ animation: "float1 8s ease-in-out infinite 2s" }}
        />
        <div
          className="orb w-[250px] h-[250px] bg-fuchsia-500/10 bottom-[5%] left-[30%]"
          style={{ animation: "float2 11s ease-in-out infinite 1s" }}
        />

        {/* hero content */}
        <div
          className="relative max-w-7xl mx-auto px-6 md:px-8 pt-32 pb-20"
          style={{ transform: `translateY(${scrollY * -0.15}px)` }}
        >
          <div className="max-w-3xl">
            <div className="inline-block px-5 py-2 rounded-full bg-violet-500/15 text-violet-300 text-sm font-medium mb-8 border border-violet-500/20 backdrop-blur-sm">
              Интеллектуальное волонтёрство Казахстана
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold leading-[1.1] mb-8">
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                {typed}
              </span>
              <span
                className="inline-block w-[4px] h-[0.85em] bg-violet-400 ml-1 align-text-bottom"
                style={{ opacity: cursorVisible ? 1 : 0 }}
              />
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl">
              Dos Community — платформа интеллектуального волонтёрства и
              благотворительный проект фонда «Дара». Более 10 лет мы упрощаем
              коммуникацию между профессионалами и НКО Казахстана.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-medium transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] hover:scale-105"
              >
                Присоединиться
              </a>
              <a
                href="#about"
                className="px-8 py-4 border border-gray-700 hover:border-violet-500/50 rounded-xl font-medium transition-all duration-300 hover:bg-white/5 backdrop-blur-sm"
              >
                Узнать больше
              </a>
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-gray-500 tracking-widest uppercase">
            Скролл
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2">
            <div
              className="w-1.5 h-1.5 rounded-full bg-violet-400"
              style={{ animation: "pulse-soft 2s ease-in-out infinite" }}
            />
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="relative py-20">
        <div
          ref={fadeStats.ref}
          className={`fade-section ${fadeStats.visible ? "visible" : ""} max-w-7xl mx-auto px-6 md:px-8`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { counter: c1, suffix: "+ лет", label: "Работы" },
              { counter: c2, suffix: "+", label: "Волонтёров" },
              { counter: c3, suffix: "+", label: "НКО в реестре" },
              { counter: c4, suffix: "+", label: "Реализованных проектов" },
            ].map((s) => (
              <div
                key={s.label}
                ref={s.counter.ref}
                className="text-center p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-violet-500/30 transition-all duration-500 hover:bg-white/[0.06]"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  {s.counter.count.toLocaleString()}
                  {s.suffix}
                </div>
                <div className="text-gray-500 mt-3 text-sm uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="relative py-20">
        <MatrixRain />
        <div
          ref={fadeAbout.ref}
          className={`fade-section ${fadeAbout.visible ? "visible" : ""} relative max-w-7xl mx-auto px-6 md:px-8`}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">О платформе</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/50 to-transparent" />
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                Dos Community — платформа интеллектуального волонтёрства и
                благотворительный проект фонда «Дара». Более 10 лет мы собираем
                профессионалов из разных сфер с опытом в социальных проектах,
                чтобы помогать некоммерческим организациям Казахстана.
              </p>
              <p>
                Наша миссия — «Помогаем помогать». Мы упрощаем коммуникацию
                между интеллектуальными волонтёрами и НКО, повышаем уровень
                некоммерческих организаций и поддерживаем реестр всех
                зарегистрированных НПО Казахстана.
              </p>
            </div>
            <div className="space-y-4">
              {[
                "Интеллектуальное волонтёрство и pro bono консалтинг",
                "Dos Academy — онлайн-школа для НПО/НКО",
                "Реестр всех зарегистрированных НПО Казахстана",
                "Менторство и поддержка социальных проектов",
              ].map((item, i) => (
                <div
                  key={item}
                  className="group flex items-center gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-violet-500/40 transition-all duration-500 hover:bg-white/[0.06] cursor-default"
                  style={{
                    transitionDelay: `${i * 100}ms`,
                  }}
                >
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 group-hover:shadow-[0_0_12px_rgba(139,92,246,0.6)] transition-shadow duration-500" />
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="py-20">
        <div
          ref={fadeProjects.ref}
          className={`fade-section ${fadeProjects.visible ? "visible" : ""} max-w-7xl mx-auto px-6 md:px-8`}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">Проекты</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-fuchsia-500/50 to-transparent" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Dos Academy",
                desc: "Онлайн-школа для сотрудников НПО/НКО Казахстана. Запущена в 2025 году для повышения квалификации специалистов некоммерческого сектора.",
                tag: "Образование",
                icon: "{ }",
              },
              {
                title: "Реестр НКО",
                desc: "База данных всех зарегистрированных НПО Казахстана — их деятельность, задачи и возможности для волонтёров.",
                tag: "Данные",
                icon: "< >",
              },
              {
                title: "Интеллектуальное волонтёрство",
                desc: "Программа менторства и pro bono консалтинга — профессионалы помогают НКО решать задачи в маркетинге, праве, финансах и IT.",
                tag: "Волонтёрство",
                icon: "/ /",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="tilt-card glow-card p-8 rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-violet-500/20 cursor-default"
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs px-3 py-1.5 rounded-full bg-violet-500/20 text-violet-300 font-medium tracking-wider uppercase">
                    {p.tag}
                  </span>
                  <span className="text-2xl font-mono text-violet-500/60">
                    {p.icon}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
                <p className="text-gray-500 leading-relaxed">{p.desc}</p>
                <div className="mt-6 pt-4 border-t border-white/5">
                  <span className="text-sm text-violet-400 hover:text-violet-300 cursor-pointer transition-colors">
                    Подробнее &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ EVENTS (timeline) ============ */}
      <section id="events" className="py-20">
        <div
          ref={fadeEvents.ref}
          className={`fade-section ${fadeEvents.visible ? "visible" : ""} max-w-7xl mx-auto px-6 md:px-8`}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">Мероприятия</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <div className="timeline-line space-y-6 pl-2">
            {[
              {
                date: "2025",
                title: "Запуск Dos Academy — онлайн-школы для НПО/НКО",
                loc: "Онлайн",
              },
              {
                date: "2024",
                title: "Обновление реестра НКО Казахстана",
                loc: "Астана, ул. Достык, 18",
              },
              {
                date: "2023",
                title: "Конференция интеллектуального волонтёрства",
                loc: "Астана",
              },
            ].map((e, i) => (
              <div
                key={e.title}
                className="flex items-start gap-6 group"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* timeline dot */}
                <div className="relative z-10 mt-1 flex-shrink-0">
                  <div className="w-[14px] h-[14px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-shadow duration-500" />
                </div>
                {/* card */}
                <div className="flex-1 p-6 rounded-xl bg-white/[0.03] border border-white/10 hover:border-violet-500/30 transition-all duration-500 hover:bg-white/[0.06] group-hover:translate-x-2">
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <span className="text-sm font-semibold px-3 py-1 rounded-full bg-violet-500/15 text-violet-300">
                      {e.date}
                    </span>
                    <span className="text-xs text-gray-500">{e.loc}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {e.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="contact" className="py-20">
        <div
          ref={fadeCta.ref}
          className={`fade-section ${fadeCta.visible ? "visible" : ""} max-w-5xl mx-auto px-6 md:px-8`}
        >
          <div className="animated-gradient-bg rounded-3xl border border-white/10 p-12 md:p-16 text-center relative overflow-hidden">
            {/* decorative orb */}
            <div
              className="orb w-[300px] h-[300px] bg-cyan-500/20 top-[-20%] right-[-10%]"
              style={{ animation: "float2 8s ease-in-out infinite" }}
            />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Станьте волонтёром Dos Community
              </h2>
              <p className="text-gray-300/80 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
                Присоединяйтесь к платформе интеллектуального волонтёрства.
                Помогайте НКО Казахстана своими профессиональными навыками.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                {[
                  ["Instagram", "@dos.community"],
                  ["Email", "info@dos.community"],
                  ["Телефон", "+7 705 583 2764"],
                ].map(([platform, handle]) => (
                  <span
                    key={platform}
                    className="px-5 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:border-violet-400/40 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                  >
                    <span className="text-violet-300 font-medium">
                      {platform}:
                    </span>{" "}
                    {handle}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-white/5 mt-8">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent font-semibold">
            &copy; 2026 Dos Community — проект фонда &laquo;Дара&raquo;
          </span>
          <span>г. Астана, ул. Достык, 18, офис 20.17 | dos.community</span>
        </div>
      </footer>
    </div>
  );
}

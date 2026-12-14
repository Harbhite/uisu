import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Users, BookOpen, Award, Star, ArrowRight, MapPin, Quote, Megaphone, ShieldCheck, Fingerprint, Calendar, GraduationCap, Brain, FileText, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import { TextRotate, CountUp, SectionLabel, GhostWord } from "@/components/home/HomeBits";
import { TimelineDiagram, StructureDiagram } from "@/components/Diagrams";
import { AnnouncementsBanner } from "@/components/AnnouncementsBanner";
import { NotificationPrompt } from "@/components/NotificationPrompt";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { LeaderCard } from "@/components/LeaderCard";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Menu } from "@/components/Menu";
import { Footer } from "@/components/Footer";
import { NewsletterSection } from "@/components/NewsletterSection";
import { BackToTop } from "@/components/BackToTop";
import { Skeleton } from "@/components/ui/skeleton";
import { RecentlyVisited } from "@/components/RecentlyVisited";
import { OnboardingTour } from "@/components/OnboardingTour";
import { ExamCountdown } from "@/components/ExamCountdown";

// Heavy, below-the-fold sections are code-split and only mounted when scrolled near.
const TowerScene = lazy(() => import("@/components/QuantumScene").then((m) => ({ default: m.TowerScene })));
const CampusMap = lazy(() => import("@/components/CampusMap").then((m) => ({ default: m.CampusMap })));
const TriviaSection = lazy(() => import("@/components/Trivia").then((m) => ({ default: m.TriviaSection })));

// --- SUB-COMPONENTS ---

const LazyOnView = ({
  children,
  minHeight = 320,
  rootMargin = "400px",
  className = "",
}: {
  children: React.ReactNode;
  minHeight?: number;
  rootMargin?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref} className={className} style={{ minHeight: visible ? undefined : minHeight }}>
      {visible ? (
        <Suspense fallback={<div className="h-full w-full animate-pulse bg-slate-100" style={{ minHeight }} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  );
};

const toLocalDateString = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

// new Date("2026-12-10") is parsed as UTC; parse date-only strings as local so the day never shifts.
const eventDateParts = (value: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(value);
  if (Number.isNaN(date.getTime())) return { day: "\u2013", month: "" };
  return { day: String(date.getDate()), month: date.toLocaleDateString("en-GB", { month: "short" }) };
};

const formatEventDate = (value: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(sameYear ? {} : { year: "numeric" }) });
};

const MARQUEE_ITEMS = ["First and Best", "The Greatest Uites", "Father of Intellectual Unionism", "Est. 1948", "Aluta Continua", "Victoria Ascerta"];

const MarqueeRow = ({ hidden = false }: { hidden?: boolean }) => (
  <div className="flex gap-8 items-center shrink-0 pr-8" aria-hidden={hidden || undefined}>
    {MARQUEE_ITEMS.map((item) => (
      <span key={item} className="flex items-center gap-8">
        <span>{item}</span> <Star size={10} fill="currentColor" aria-hidden="true" />
      </span>
    ))}
  </div>
);

const Marquee = () => (
  <div className="bg-nobel-gold text-ui-blue py-2 overflow-hidden relative z-40 cursor-default mt-[72px] md:mt-[88px]" role="group" aria-label="University of Ibadan Students' Union slogans">
    <div className="animate-marquee whitespace-nowrap flex w-max font-bold text-xs tracking-[0.2em] uppercase">
      <MarqueeRow />
      <MarqueeRow hidden />
    </div>
  </div>
);

interface ParallaxCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
  href: string;
  progress: MotionValue<number>;
  horizontalProgress: MotionValue<number>;
  index: number;
  totalCards: number;
  image?: string;
}

const ParallaxCard = ({ title, subtitle, description, icon: Icon, color, href, progress, horizontalProgress, index, totalCards, image }: ParallaxCardProps) => {
  const center = (index + 0.5) / totalCards;
  const range = 0.16;
  const scrollRange = [Math.max(0, center - range), center, Math.min(1, center + range)];
  const x = useTransform(progress, [0, 1], [index * 34, index * -34]);
  const imageY = useTransform(progress, [0, 1], [24, -24]);
  const scale = useTransform(horizontalProgress, scrollRange, [index === 0 ? 1 : 0.94, 1, index === totalCards - 1 ? 1 : 0.94]);
  const rotateY = useTransform(horizontalProgress, scrollRange, [index === 0 ? 0 : -3, 0, index === totalCards - 1 ? 0 : 3]);
  const imageX = useTransform(horizontalProgress, scrollRange, [-18, 0, 18]);
  
  return (
    <motion.div 
      style={{ x, scale, rotateY, transformPerspective: 1000 }}
      whileHover={{ y: -8 }}
      className={`relative h-[390px] w-[min(78vw,360px)] sm:h-[430px] sm:w-[340px] ${color} flex-shrink-0 cursor-pointer border border-white/15 overflow-hidden group transition-colors duration-500 snap-center [transform-style:preserve-3d]`}
    >
      {image ? (
        <>
          <motion.img style={{ x: imageX, y: imageY, scale: 1.12 }} src={image} alt="" loading="lazy" decoding="async" aria-hidden="true" className="pointer-events-none absolute inset-0 h-[115%] w-full object-cover grayscale-[45%] opacity-45 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-60" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40" />
        </>
      ) : null}
      <Link to={href} className="absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-7 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
        <div className="flex items-start justify-between border-b border-white/30 pb-4">
          <span className="font-mono text-xs tracking-[0.25em] text-white/75">0{index + 1} / 08</span>
          <span className="grid h-11 w-11 place-items-center border border-white/45 bg-black/15 backdrop-blur-sm"><Icon size={21} strokeWidth={1.5} /></span>
        </div>
        <div className="max-w-[290px]">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-nobel-gold">{subtitle}</p>
          <h3 className="font-editorial text-4xl leading-[0.95] tracking-tight sm:text-[2.8rem]">{title}</h3>
          <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-white/75">{description}</p>
          <span className="mt-6 inline-flex items-center gap-3 border-b border-nobel-gold pb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white transition-colors group-hover:text-nobel-gold">Explore <ArrowRight size={14} aria-hidden="true" /></span>
        </div>
      </Link>
      <span className="pointer-events-none absolute bottom-0 right-0 h-px w-0 bg-nobel-gold transition-all duration-700 group-hover:w-full" />
    </motion.div>
  );
};

const RevealHeader = ({ children, className, id }: { children?: React.ReactNode, className?: string, id?: string }) => (
  <motion.h2 id={id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, ease: "easeOut" }} className={className}>
    {children}
  </motion.h2>
);

interface ExecutiveLeader {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
  socials: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const [executives, setExecutives] = useState<ExecutiveLeader[]>([]);
  const [executivesLoading, setExecutivesLoading] = useState(true);
  const [executivesError, setExecutivesError] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState<{id: string; title: string; date: string; day: string; month: string; category: string}[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState(false);
  const [archiveCounts, setArchiveCounts] = useState<{ documents: number | null; leaders: number | null }>({ documents: null, leaders: null });

  const scrollRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"]
  });
  const { scrollXProgress: carouselScrollProgress } = useScroll({ container: carouselRef });

  // Fetch executives from database
  const fetchExecutives = useCallback(async (signal?: AbortSignal) => {
    setExecutivesLoading(true);
    setExecutivesError(false);
    try {
      let query = supabase
        .from('leaders')
        .select('id, name, role, image, bio, email, socials')
        .eq('is_active', true)
        .eq('category', 'executive')
        .order('sort_order')
        .limit(3);
      if (signal) query = query.abortSignal(signal);
      const { data, error } = await query;

      if (error) throw error;
      if (data) {
        const mapped: ExecutiveLeader[] = data.map(l => ({
          id: l.id,
          name: l.name,
          role: l.role,
          image: l.image || '/placeholder.svg',
          bio: l.bio || '',
          email: l.email || '',
          socials: (l.socials as ExecutiveLeader['socials']) || {},
        }));
        setExecutives(mapped);
      }
    } catch (err: any) {
      if (signal?.aborted || err?.name === 'AbortError') return;
      console.error('Error fetching executives:', err);
      setExecutivesError(true);
    }
    setExecutivesLoading(false);
  }, []);

  // Fetch upcoming events from database
  const fetchUpcomingEvents = useCallback(async (signal?: AbortSignal) => {
    setEventsLoading(true);
    setEventsError(false);
    try {
      // Use the local calendar date: toISOString() converts to UTC, which is "yesterday" for users in UTC+1.
      const todayStr = toLocalDateString(new Date());
      let query = supabase
        .from('events')
        .select('id, title, event_date, event_type')
        .gte('event_date', todayStr)
        .order('event_date', { ascending: true })
        .limit(3);
      if (signal) query = query.abortSignal(signal);
      const { data, error } = await query;

      if (error) throw error;
      if (data) {
        const mapped = data.map(e => ({
          id: e.id,
          title: e.title,
          date: formatEventDate(e.event_date),
          ...eventDateParts(e.event_date),
          category: e.event_type || 'Event'
        }));
        setUpcomingEvents(mapped);
      }
    } catch (err: any) {
      if (signal?.aborted || err?.name === 'AbortError') return;
      console.error('Error fetching events:', err);
      setEventsError(true);
    }
    setEventsLoading(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchExecutives(controller.signal);
    fetchUpcomingEvents(controller.signal);
    return () => controller.abort();
  }, [fetchExecutives, fetchUpcomingEvents]);

  // Live archive totals for the stats band (replaces hardcoded numbers).
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const [docs, leaders] = await Promise.all([
          supabase.from("documents").select("id", { count: "exact", head: true }).abortSignal(controller.signal),
          supabase.from("leaders").select("id", { count: "exact", head: true }).abortSignal(controller.signal),
        ]);
        if (controller.signal.aborted) return;
        setArchiveCounts({
          documents: docs.error ? null : docs.count,
          leaders: leaders.error ? null : leaders.count,
        });
      } catch {
        /* keep the placeholders */
      }
    })();
    return () => controller.abort();
  }, []);

  const handleLogout = async () => {
    await signOut();
  };

  const navLinks = [
    { name: "Governance", href: "/governance" },
    { name: "History", href: "/history" },
    { name: "Constitution", href: "/constitution" },
    { name: "Leaders", href: "/current-leaders" },
    { name: "Past leaders", href: "/past-leaders" },
    { name: "Documents", href: "/documents" },
    { name: "Archives", href: "/archives" },
    { name: "Inks vault", href: "/inks-vault" },
    { name: "Campus map", href: "/campus-map" },
    { name: "Halls of residence", href: "/halls" },
    { name: "Communities", href: "/communities" },
    { name: "Events", href: "/events" },
    { name: "Announcements", href: "/announcements" },
    { name: "Resources", href: "/resources" },
  ];

  const parallaxCards = [
    { title: "Study Hub", subtitle: "Learn · 01", description: "Past questions, AI quizzes and tools to make every study session count.", icon: GraduationCap, color: "bg-emerald-950", href: "/resources", image: "/screenshots/documents.png" },
    { title: "Our Leaders", subtitle: "People · 02", description: "Meet the students shaping the union and carrying its work forward.", icon: Users, color: "bg-neutral-900", href: "/current-leaders", image: "/archive/tekena-tamuno-640.webp" },
    { title: "Inks Vault", subtitle: "Create · 03", description: "A living collection of ideas, expression and student creativity.", icon: BookOpen, color: "bg-zinc-900", href: "/inks-vault", image: "/screenshots/inks-vault.png" },
    { title: "Announcements", subtitle: "What's on · 04", description: "The latest union updates, events and things worth showing up for.", icon: Megaphone, color: "bg-red-950", href: "/announcements", image: "/screenshots/announcements.png" },
    { title: "Union History", subtitle: "Our story · 05", description: "Trace the voices, movements and moments behind a legacy since 1948.", icon: Award, color: "bg-stone-900", href: "/history", image: "/archive/ibadan-gate-1600.webp" },
    { title: "Past Leaders", subtitle: "The record · 06", description: "Explore the presidents and people who built on the work before us.", icon: Users, color: "bg-neutral-800", href: "/past-leaders", image: "/screenshots/past-leaders.png" },
    { title: "Communities", subtitle: "Find your people · 07", description: "Discover the clubs and societies that make campus feel like yours.", icon: Users, color: "bg-emerald-900", href: "/communities", image: "/screenshots/communities.png" },
    { title: "The Republics", subtitle: "On campus · 08", description: "Navigate halls, landmarks and the places that make Ibadan home.", icon: MapPin, color: "bg-[#29241e]", href: "/campus-map", image: "/screenshots/campus-map.png" },
  ];

  // Sources: Wikiquote (Wole Soyinka, quote from The Man Died, 1972, p. 13); Wikipedia: Segun Okeowo, Ali Must Go,
  // Thomas Adeoye Lambo (Adepeju), University of Ibadan.
  const giants = [
    { name: "Wole Soyinka", text: "The man dies in all who keep silent in the face of tyranny.", isQuote: true, role: "Nobel Laureate & UI Alumnus", source: "The Man Died (1972)" },
    { name: "Segun Okeowo", text: "Led the 1978 \u201cAli Must Go\u201d protests as President of the National Union of Nigerian Students.", isQuote: false, role: "NUNS President, 1978", source: "" },
    { name: "Kunle Adepeju", text: "A University of Ibadan student killed by police at a protest during Prof. Lambo\u2019s vice-chancellorship (1967\u201371).", isQuote: false, role: "Student Martyr", source: "" }
  ];

  const stats: { label: string; val: string | number | null; suffix?: string }[] = [
    { label: "UI Founded", val: "1948" },
    { label: "Archive Documents", val: archiveCounts.documents },
    { label: "Leaders on Record", val: archiveCounts.leaders },
    { label: "Students (approx.)", val: 33, suffix: "k" }
  ];


  return (
    <div className="home-root min-h-dvh bg-nobel-cream text-slate-900 font-sans selection:bg-nobel-gold selection:text-white overflow-x-hidden pb-16 md:pb-0">
      <SEO
        title="UISU SPACE"
        description="The official digital space of the University of Ibadan Students' Union (UISU). Preserving legacy, celebrating leadership, powering the future."
        image="/og/og-home.png"
      />
      
      {/* Onboarding Tour for new users */}
      {user && <OnboardingTour userId={user.id} />}
      
      {/* Marquee Banner */}
      <Marquee />
      
      {/* Announcements Banner */}
      <AnnouncementsBanner />
      
      {/* Notification Prompt */}
      <NotificationPrompt />
      
      {/* Floating Navbar */}
      <Navbar
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        user={user}
        handleLogout={handleLogout}
      />

      {/* Full Menu Dropdown */}
      <Menu
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        navLinks={navLinks}
        user={user}
        handleLogout={handleLogout}
      />

      {/* Hero Section */}
      <header className="relative min-h-dvh flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-nobel-cream">
        <div className="absolute inset-0 opacity-20 pointer-events-none noise-overlay mix-blend-multiply"></div>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img src="/archive/ibadan-gate-1600.webp" alt="" decoding="async" className="h-full w-full object-cover grayscale opacity-[0.16]" />
          <div className="absolute inset-0 bg-gradient-to-b from-nobel-cream/50 via-nobel-cream/85 to-nobel-cream" />
          <div className="absolute inset-0 bg-ui-blue/[0.06] mix-blend-multiply" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
            <motion.span initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-[clamp(3.5rem,13vw,8.5rem)] leading-[0.9] font-bold tracking-[-0.045em] text-ui-blue">UNION</motion.span>
            <motion.span aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="text-6xl md:text-8xl text-nobel-gold inline-flex"><Star size={80} fill="currentColor" /></motion.span>
            <motion.span initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-[clamp(3.5rem,13vw,8.5rem)] leading-[0.9] font-editorial font-medium italic tracking-[-0.03em] text-ui-blue">Legacy</motion.span>
          </h1>
          <div className="mx-auto mb-5 h-px w-28 bg-gradient-to-r from-transparent via-nobel-gold to-transparent" aria-hidden="true" />
          <TextRotate className="mb-8 text-sm md:text-base font-semibold uppercase tracking-[0.35em] text-nobel-gold" phrases={["Study smarter", "Know your history", "Meet your leaders", "Find what's on"]} />
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-16 leading-relaxed">
            Platform packed with <span className="bg-slate-100 px-2 rounded-md text-ui-blue font-medium">History</span> & <span className="bg-slate-100 px-2 rounded-md text-ui-blue font-medium">Intellectualism</span>. Preserving the Aluta spirit since 1948.
          </motion.p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 -mt-8 mb-6">
            <Link to="/resources" className="inline-flex items-center gap-2 rounded-full px-8 py-4 bg-ui-blue text-white text-xs font-bold uppercase tracking-widest border border-ui-blue hover:bg-nobel-gold hover:text-ui-blue transition-colors">
              Start studying <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/history" className="inline-flex items-center gap-2 rounded-full px-8 py-4 bg-transparent text-ui-blue text-xs font-bold uppercase tracking-widest border border-ui-blue hover:bg-white transition-colors">
              Explore the history
            </Link>
          </div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-slate-500">University of Ibadan · est. 1948 · ~33k students</p>
          
        </div>
      </header>

      {/* Feature carousel: a tactile, scroll-driven index directly beneath the hero */}
      <section ref={scrollRef} aria-labelledby="union-features-title" className="relative overflow-hidden bg-nobel-cream py-16 text-slate-950 sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.10] noise-overlay mix-blend-multiply" aria-hidden="true" />
        <div className="relative mx-auto mb-9 flex max-w-[1440px] flex-col gap-6 px-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-16">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-800">A union in motion · 1948—today</p>
            <RevealHeader id="union-features-title" className="font-editorial text-4xl leading-[0.95] tracking-tight text-slate-950 sm:text-6xl">More than a homepage.<br /><span className="italic text-nobel-gold">A whole student world.</span></RevealHeader>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-slate-600">Move through the places, people and ideas that make UISU yours.</p>
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 bg-gradient-to-r from-nobel-cream to-transparent sm:w-10 lg:w-16" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 bg-gradient-to-l from-nobel-cream to-transparent sm:w-10 lg:w-16" aria-hidden="true" />
          <div ref={carouselRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-8 no-scrollbar sm:gap-4 sm:px-10 lg:px-16" aria-label="Explore union features; scroll horizontally">
            {parallaxCards.map((card, index) => (
              <ParallaxCard
                key={card.title}
                index={index}
                totalCards={parallaxCards.length}
                progress={scrollYProgress}
                horizontalProgress={carouselScrollProgress}
                title={card.title}
                subtitle={card.subtitle}
                description={card.description}
                icon={card.icon}
                color={card.color}
                image={card.image}
                href={card.href}
              />
            ))}
          </div>
        </div>
        <div className="mx-auto mt-1 flex max-w-[1440px] items-center justify-between px-6 text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500 sm:px-10 lg:px-16">
          <span>Scroll to explore</span><span>01 — 08</span>
        </div>
      </section>

      <main>
        {/* Recently Visited */}
        <div className="container mx-auto px-6 pt-6">
          <RecentlyVisited />
        </div>
        
        {/* Introduction Section */}
        <section id="introduction" className="py-20 md:py-28 bg-nobel-cream relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-nobel-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative z-10">
            <div className="md:col-span-5">
              <SectionLabel num="01" className="mb-5">About Us</SectionLabel>
              <RevealHeader className="font-editorial text-5xl md:text-6xl mb-6 leading-tight text-ui-blue">The Father of <br/><span className="italic text-nobel-gold">Intellectual Unionism.</span></RevealHeader>
              <p className="text-lg text-slate-500 font-medium">First and Best.</p>
            </div>
            <div className="md:col-span-7 text-xl text-slate-800 leading-relaxed space-y-6 font-light">
              <p>Founded in 1948, the University of Ibadan Students' Union represents the students of <strong>Nigeria's oldest degree-awarding university</strong>.</p>
              <p>From the anti-colonial struggles to the fight for democracy, Uites have always stood on the side of the people. This archive serves to document that rich history, structure, and culture.</p>
              <div className="pt-4">
                <Link to="/governance" className="group flex items-center gap-2 text-ui-blue font-bold uppercase tracking-widest text-sm">
                  Start Exploring <ArrowRight className="group-hover:translate-x-2 transition-transform"/>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Study Tools Section */}
        <section id="study" className="overflow-hidden relative py-20 md:py-28 bg-white border-t border-slate-100">
          <GhostWord className="-top-2 right-2">STUDY</GhostWord>
          <div className="relative z-10 container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <SectionLabel num="02" className="mb-4">For every Uite</SectionLabel>
                <RevealHeader className="font-editorial text-5xl text-ui-blue">Walk into every exam <span className="italic text-nobel-gold">prepared.</span></RevealHeader>
              </div>
              <Link to="/resources" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ui-blue hover:text-nobel-gold transition-colors">
                All resources <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[minmax(11rem,auto)]">
              <Link to="/resources/ai-quiz" className="group relative isolate flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-ui-deep via-ui-blue to-ui-dark p-8 text-white shadow-premium transition-transform duration-300 hover:-translate-y-1 md:col-span-2 md:row-span-2 md:p-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                <Brain aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-12 -z-10 text-white/[0.06]" size={300} />
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-nobel-gold">AI-powered</span>
                  <h3 className="mt-6 font-editorial text-4xl md:text-5xl leading-tight">AI Quiz</h3>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-slate-200">Turn your notes into practice questions and find your weak spots before the exam does.</p>
                </div>
                <span className="mt-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-nobel-gold">
                  Try it now <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>

              <Link to="/resources/flashcards" className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-nobel-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:border-nobel-gold md:col-span-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                <BookOpen aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 text-nobel-gold/10" size={150} />
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ui-blue text-white"><BookOpen size={22} aria-hidden="true" /></span>
                  <h3 className="mt-5 font-editorial text-2xl text-ui-blue transition-colors group-hover:text-nobel-gold">Flashcards</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">Generate decks from your notes and revise faster.</p>
                </div>
                <ArrowRight className="relative mt-6 self-end text-slate-400 transition group-hover:translate-x-1 group-hover:text-nobel-gold" size={20} aria-hidden="true" />
              </Link>

              <Link to="/resources/past-questions" className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nobel-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-ui-blue"><FileText size={20} aria-hidden="true" /></span>
                <div className="mt-6">
                  <h3 className="font-editorial text-xl text-ui-blue transition-colors group-hover:text-nobel-gold">Past Questions</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">Search and practise with past papers.</p>
                </div>
              </Link>

              <Link to="/resources/gpa-calculator" className="group flex flex-col justify-between rounded-3xl border border-nobel-gold/40 bg-nobel-gold/15 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-nobel-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-ui-blue"><Calculator size={20} aria-hidden="true" /></span>
                <div className="mt-6">
                  <h3 className="font-editorial text-xl text-ui-blue">GPA Calculator</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">Track your CGPA and cut-off marks.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Giants of Aluta Section */}
        <section className="relative overflow-hidden border-y border-[#e7dfd1] bg-nobel-cream py-20 md:py-28">
          <GhostWord className="top-4 -left-2">LEGACY</GhostWord>
          <div className="container relative z-10 mx-auto px-6">
            <div className="mx-auto mb-12 max-w-6xl md:mb-16">
              <SectionLabel num="03" className="mb-5">Alumni Legacy</SectionLabel>
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <RevealHeader className="font-editorial text-5xl leading-[0.98] text-ui-blue md:text-6xl">Giants of <span className="italic text-slate-500">Aluta</span></RevealHeader>
                <p className="max-w-sm text-sm leading-relaxed text-slate-600">The voices, movements and courage that carried the student struggle forward.</p>
              </div>
            </div>

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
              {giants.map((giant, i) => {
                const featured = i === 0;
                const chapter = ["The voice", "The movement", "The sacrifice"][i];
                const marker = ["01", "1978", "1967"][i];
                return (
                  <motion.article
                    key={giant.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.1, duration: 0.55 }}
                    className={`group relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden border p-7 transition-colors duration-500 sm:p-8 focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-nobel-gold ${featured ? "min-h-[27rem] border-ui-blue bg-ui-blue text-white sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:p-10" : "border-[#ded4c2] bg-[#f7f3eb] text-ui-blue hover:border-nobel-gold/70 hover:bg-white lg:col-span-5"}`}
                  >
                    <div aria-hidden="true" className={`pointer-events-none absolute -right-5 -top-12 select-none font-editorial text-[11rem] leading-none transition-transform duration-700 group-hover:-translate-y-2 group-hover:translate-x-1 ${featured ? "text-white/[0.055]" : "text-ui-blue/[0.045]"}`}>{marker}</div>
                    {featured ? <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110"><div className="absolute inset-7 rounded-full border border-white/10" /></div> : null}

                    <div className="relative z-10 flex items-center justify-between border-b border-current/15 pb-4">
                      <span className={`text-[10px] font-bold uppercase tracking-[0.24em] ${featured ? "text-nobel-gold" : "text-amber-800"}`}>{chapter}</span>
                      {featured ? <Quote aria-hidden="true" className="text-nobel-gold/70" size={21} /> : <span aria-hidden="true" className="h-px w-8 bg-nobel-gold transition-all duration-500 group-hover:w-14" />}
                    </div>

                    <div className="relative z-10 py-8">
                      <p className={`max-w-2xl font-editorial leading-[1.18] ${featured ? "text-[clamp(1.75rem,3.5vw,3.25rem)] italic text-white" : "text-lg leading-relaxed text-slate-700"}`}>
                        {giant.isQuote ? `\u201c${giant.text}\u201d` : giant.text}
                      </p>
                    </div>

                    <div className={`relative z-10 border-t border-current/15 pt-5 ${featured ? "border-white/20" : ""}`}>
                      <h3 className={`font-bold uppercase tracking-[0.14em] ${featured ? "text-sm text-white" : "text-xs text-ui-blue"}`}>{giant.name}</h3>
                      <p className={`mt-1 text-[10px] uppercase tracking-[0.12em] ${featured ? "text-white/65" : "text-slate-500"}`}>{giant.role}</p>
                      {giant.source ? <p className={`mt-1 text-xs italic ${featured ? "text-nobel-gold" : "text-slate-500"}`}>{giant.source}</p> : null}
                    </div>
                  </motion.article>
                );
              })}
            </div>
            <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-slate-500">
              Sources:{" "}
              <a className="underline" href="https://en.wikiquote.org/wiki/Wole_Soyinka" target="_blank" rel="noopener noreferrer">Wikiquote: Wole Soyinka</a>,{" "}
              <a className="underline" href="https://en.wikipedia.org/wiki/Segun_Okeowo" target="_blank" rel="noopener noreferrer">Wikipedia: Segun Okeowo</a>,{" "}
              <a className="underline" href="https://en.wikipedia.org/wiki/Ali_Must_Go" target="_blank" rel="noopener noreferrer">Ali Must Go</a>,{" "}
              <a className="underline" href="https://en.wikipedia.org/wiki/Thomas_Adeoye_Lambo" target="_blank" rel="noopener noreferrer">Thomas Adeoye Lambo</a>.
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section id="history" className="overflow-hidden relative py-20 md:py-28 bg-white">
          <GhostWord className="-top-2 right-0">HISTORY</GhostWord>
          <div className="relative z-10 container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <SectionLabel num="04" className="mb-4">The Record</SectionLabel>
                <RevealHeader className="font-editorial text-5xl text-ui-blue mb-6">Historical Path</RevealHeader>
                <p className="text-lg text-slate-600 leading-relaxed font-light">The history of the Union is written in the ink of intellectualism and the sweat of struggle. Trace the defining moments.</p>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="shrink-0">
                <Link to="/history" className="block px-8 py-3 bg-ui-blue text-white rounded-full text-xs font-bold uppercase tracking-widest border border-ui-blue shadow-lg">
                  Explore full history
                </Link>
              </motion.div>
            </div>
            <TimelineDiagram />
          </div>
        </section>

        {/* Union Symbols Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-ui-deep via-ui-blue to-ui-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 noise-overlay opacity-5 mix-blend-overlay"></div>
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <SectionLabel num="05" tone="dark" className="mb-5">Union Lore</SectionLabel>
              <RevealHeader className="font-editorial text-5xl mb-8">The Union <span className="italic text-slate-400">Symbols</span></RevealHeader>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 bg-white/10 flex items-center justify-center rounded-xl border border-white/10"><Award className="text-nobel-gold" /></div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2">The Shield</h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">Representing the defense of student rights and the preservation of welfare since the University’s founding in 1948.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 bg-white/10 flex items-center justify-center rounded-xl border border-white/10"><ShieldCheck className="text-nobel-gold" /></div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2">The Motto</h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">"Intellectualism and Welfare" — our guiding light in every negotiation and movement.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 bg-white/10 flex items-center justify-center rounded-xl border border-white/10"><Star className="text-nobel-gold" /></div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2">The First & Best</h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">A standard of excellence that permeates every faculty, hall, and student endeavor.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/[0.04] border border-nobel-gold/40 rounded-3xl p-12 relative overflow-hidden backdrop-blur-sm group shadow-[inset_0_0_0_6px_rgba(0,26,51,1),inset_0_0_0_7px_rgba(197,160,89,0.35)]">
              <div className="absolute -top-12 -right-12 text-white opacity-5 rotate-12 group-hover:rotate-45 transition-transform duration-1000"><Star size={300} fill="currentColor" /></div>
              <h3 className="font-editorial text-2xl text-nobel-gold mb-8 uppercase tracking-widest border-b border-white/10 pb-4">Union Anthem</h3>
              <div className="font-editorial text-lg md:text-xl text-slate-200 italic space-y-8 leading-loose">
                <p>The First and the Best in the land,<br/>Forever we'll stand hand in hand,<br/>With truth and with knowledge we'll lead,<br/>Meeting every student's need.</p>
                <p>Aluta! Continua!<br/>Our struggle is not in vain,<br/>Victoria! Ascerta!<br/>The Union shall rise again.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Governance Structure Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-6 relative z-10">
            <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <SectionLabel num="06" className="mb-4">Governance</SectionLabel>
                <RevealHeader className="font-editorial text-5xl text-ui-blue md:text-6xl">Power Structure</RevealHeader>
              </div>
              <div className="max-w-2xl lg:justify-self-end">
                <p className="mb-4 text-xl leading-relaxed font-light italic text-slate-500">Checks, balances, and constitutional integrity.</p>
                <p className="text-base leading-relaxed font-light text-slate-600 md:text-lg">The <strong>CEC</strong> executes, the <strong>SRC</strong> legislates, and the <strong>Judiciary</strong> interprets. Together, they form a model republic within the ivory tower.</p>
                <Link to="/governance" className="group mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-nobel-gold transition-colors hover:text-ui-blue">
                  Read Legal Framework <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <StructureDiagram />
          </div>
        </section>

        {/* Halls of Residence Section */}
        <section id="halls" className="py-20 md:py-28 bg-nobel-cream">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <SectionLabel num="07" className="mb-4 justify-center">Residence</SectionLabel>
              <RevealHeader className="font-editorial text-5xl mb-4 text-ui-blue uppercase tracking-tighter">The Nations</RevealHeader>
              <p className="text-xs text-slate-500 uppercase tracking-[0.5em] font-bold">Halls of Residence</p>
            </div>
            <div className="max-w-6xl mx-auto"><LazyOnView minHeight={560}><CampusMap /></LazyOnView></div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <div className="w-16 h-1 bg-nobel-gold mx-auto mb-12"></div>
            <RevealHeader className="text-5xl md:text-6xl font-editorial text-ui-blue leading-tight mb-12">Digitizing the <span className="italic text-slate-500">Intellectual Vanguard</span> for the Next Generation.</RevealHeader>
            <p className="text-xl text-slate-500 font-light leading-relaxed mb-16">The UISU Archive is not just a repository of dates; it is a live blueprint of how the "First and Best" navigated the currents of history. We preserve the legacy so that the future can build on a solid foundation of consciousness.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="group px-4 md:border-l md:border-slate-200 md:first:border-l-0">
                  <div className="font-editorial tabular-nums text-4xl md:text-5xl text-ui-blue group-hover:text-nobel-gold transition-colors">{typeof stat.val === "number" ? <><CountUp value={stat.val} />{stat.suffix}</> : (stat.val ?? "\u2014")}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <Fingerprint className="absolute bottom-[-10%] right-[-5%] text-slate-50 size-96 rotate-12" />
        </section>


        {/* Trivia Section */}
        <LazyOnView minHeight={480}><TriviaSection /></LazyOnView>

        {/* Exam Countdown Widget */}
        <section className="py-12 bg-nobel-cream">
          <div className="container mx-auto px-6 max-w-5xl">
            <ExamCountdown />
          </div>
        </section>

        {/* Upcoming Events Section (New Feature) */}
        <section className="overflow-hidden relative py-20 md:py-28 bg-white border-y border-slate-100">
          <GhostWord className="top-6 left-2">EVENTS</GhostWord>
          <div className="relative z-10 container mx-auto px-6">
             <div className="flex justify-between items-end mb-12">
                <div>
                   <SectionLabel num="08" className="mb-3">Calendar</SectionLabel>
                   <h2 className="font-editorial text-4xl text-ui-blue">Upcoming <span className="italic text-nobel-gold">Events</span></h2>
                </div>
                <Link to="/events" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ui-blue hover:text-nobel-gold transition-colors">
                  View Full Calendar <ArrowRight size={14} />
                </Link>
             </div>

             {eventsLoading ? (
               <div className="divide-y divide-slate-200 border-y border-slate-200">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="flex items-center gap-6 py-6">
                     <Skeleton className="h-14 w-16" />
                     <div className="flex-1 space-y-2">
                       <Skeleton className="h-4 w-20" />
                       <Skeleton className="h-6 w-2/3" />
                     </div>
                   </div>
                 ))}
               </div>
             ) : eventsError ? (
               <div className="text-center py-12 text-slate-600" role="alert">
                 <p className="text-sm mb-4">We couldn't load upcoming events right now.</p>
                 <button type="button" onClick={() => fetchUpcomingEvents()} className="rounded-full px-6 py-2 border border-ui-blue text-ui-blue text-xs font-bold uppercase tracking-widest hover:bg-ui-blue hover:text-white transition-colors">Try again</button>
               </div>
             ) : upcomingEvents.length > 0 ? (
               <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {upcomingEvents.map((event) => (
                    <Link key={event.id} to="/events" className="group flex items-center gap-5 md:gap-8 rounded-xl px-2 py-6 md:py-8 transition-colors hover:bg-nobel-cream/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                      <div className="w-16 md:w-20 shrink-0 border-r border-slate-200 pr-5 md:pr-8 text-center" aria-label={event.date}>
                        <div className="font-editorial tabular-nums text-4xl md:text-5xl leading-none text-ui-blue group-hover:text-nobel-gold transition-colors">{event.day}</div>
                        <div className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-500">{event.month}</div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="mb-2 inline-block border-b border-nobel-gold/60 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ui-blue">{event.category}</span>
                        <h3 className="truncate font-editorial text-xl md:text-2xl text-ui-blue group-hover:text-nobel-gold transition-colors">{event.title}</h3>
                      </div>
                      <ArrowRight className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-nobel-gold" size={20} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
             ) : (
               <div className="text-center py-12 text-slate-500">
                 <Calendar size={48} className="mx-auto mb-4 opacity-30" />
                 <p className="text-sm">No upcoming events scheduled</p>
               </div>
             )}

             <div className="mt-8 text-center md:hidden">
                <Link to="/events" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ui-blue hover:text-nobel-gold transition-colors">
                  View Full Calendar <ArrowRight size={14} />
                </Link>
             </div>
          </div>
        </section>

        {/* Campus Culture Section */}
        <section className="relative overflow-hidden border-t border-slate-200 bg-nobel-cream">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="group relative min-h-[58svh] overflow-hidden bg-[#e8e6df] md:min-h-[760px]">
              <LazyOnView className="absolute inset-0 h-full w-full" minHeight={0}><TowerScene /></LazyOnView>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-80" />
              <div className="pointer-events-none absolute bottom-0 left-0 p-7 text-white sm:p-10">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.28em] text-nobel-gold">Iconic architecture · drag to rotate</span>
                <p className="font-editorial text-2xl sm:text-3xl">The Tower of Ibadan</p>
              </div>
            </div>
            <div className="flex min-h-[560px] flex-col justify-center px-6 py-16 sm:px-10 md:min-h-[760px] md:px-12 lg:px-20">
              <RevealHeader className="mb-8 font-editorial text-5xl text-ui-blue sm:text-6xl">Campus Culture</RevealHeader>
              <p className="mb-8 max-w-xl text-xl leading-relaxed text-slate-600 font-light">Life as a Uite is unique. From the gyration at the SUB to the quiet study sessions at Kenneth Dike Library. The halls are nations with their own rich traditions.</p>
              <div className="max-w-xl border-l-4 border-nobel-gold bg-white/75 p-7 sm:p-8">
                <p className="mb-4 font-editorial text-2xl italic leading-relaxed text-ui-blue">"The greatest weapon against tyranny is the sharp mind of the intellectual."</p>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">System Command Vanguard</p>
              </div>
            </div>
          </div>
        </section>

        {/* Executives Preview Section */}
        <section className="overflow-hidden relative py-20 md:py-28 bg-white border-t border-slate-200">
          <GhostWord className="-top-2 right-2">LEADERS</GhostWord>
          <div className="relative z-10 container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <SectionLabel num="09" className="mb-4">Leadership</SectionLabel>
                <RevealHeader className="font-editorial text-5xl text-ui-blue">Meet The <span className="italic text-slate-500">Executives</span></RevealHeader>
              </div>
            </div>

            {executivesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden">
                    <Skeleton className="aspect-[4/5] w-full" />
                    <div className="p-4 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : executivesError ? (
              <div className="text-center py-12 text-slate-600" role="alert">
                <p className="text-sm mb-4">We couldn't load the executives right now.</p>
                <button type="button" onClick={() => fetchExecutives()} className="rounded-full px-6 py-2 border border-ui-blue text-ui-blue text-xs font-bold uppercase tracking-widest hover:bg-ui-blue hover:text-white transition-colors">Try again</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {executives.map((leader) => (
                  <LeaderCard key={leader.id} leader={leader} />
                ))}
              </div>
            )}

            <div className="mt-12 text-center">
              <Link 
                to="/current-leaders" 
                className="inline-flex items-center gap-3 px-8 py-4 bg-ui-blue text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-nobel-gold transition-colors group"
              >
                See All Leaders <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        <NewsletterSection />
        <Footer />
      </main>
      <BackToTop />
    </div>
  );
};

export default Index;

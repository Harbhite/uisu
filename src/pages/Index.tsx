import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Users, BookOpen, Award, Star, ArrowRight, MapPin, Quote, Megaphone, ShieldCheck, Fingerprint, Calendar, GraduationCap, Brain, FileText, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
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
  icon: React.ElementType;
  color: string;
  href: string;
  progress: MotionValue<number>;
  index: number;
}

const ParallaxCard = ({ title, subtitle, icon: Icon, color, href, progress, index }: ParallaxCardProps) => {
  const x = useTransform(progress, [0, 1], [index * 50, index * -50]);
  
  return (
    <motion.div 
      style={{ x }}
      whileHover={{ y: -8, scale: 1.03 }}
      animate={{ 
        y: [0, -3, 0],
      }}
      transition={{
        y: { duration: 2.5 + index * 0.3, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`relative w-64 h-80 ${color} flex-shrink-0 cursor-pointer shadow-xl border border-white/10 overflow-hidden group transition-all duration-300 snap-center rounded-none`}
    >
      <Link to={href} className="absolute inset-0 p-6 flex flex-col justify-between z-10 text-white">
        <div className="flex justify-between items-start">
          <motion.div 
            className="p-2.5 bg-white/10 backdrop-blur-md border border-white/10 rounded-none"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
          >
            <Icon size={24} />
          </motion.div>
          <div className="w-8 h-8 flex items-center justify-center border border-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-45">
            <ArrowRight size={14} />
          </div>
        </div>
        
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] opacity-60 mb-2 truncate">{subtitle}</p>
          <h3 className="font-serif text-2xl leading-none tracking-tight">{title}</h3>
          <motion.div 
            className="w-0 group-hover:w-10 h-0.5 bg-nobel-gold mt-3 transition-all duration-500"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </Link>
      <motion.div 
        className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-black/20 rounded-full blur-3xl group-hover:bg-nobel-gold/10 transition-colors duration-700"></div>
    </motion.div>
  );
};

const RevealHeader = ({ children, className }: { children?: React.ReactNode, className?: string }) => (
  <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, ease: "easeOut" }} className={className}>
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
  const [upcomingEvents, setUpcomingEvents] = useState<{id: string; title: string; date: string; category: string}[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState(false);
  const [archiveCounts, setArchiveCounts] = useState<{ documents: number | null; leaders: number | null }>({ documents: null, leaders: null });

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"]
  });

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
    { title: "Study Hub", subtitle: "AI Quizzes & Past Questions", icon: GraduationCap, color: "bg-emerald-900", href: "/resources" },
    { title: "Our Leaders", subtitle: "Current Executive", icon: Users, color: "bg-ui-blue", href: "/current-leaders" },
    { title: "Inks Vault", subtitle: "Creative Archive", icon: BookOpen, color: "bg-zinc-900", href: "/inks-vault" },
    { title: "Announcements", subtitle: "News & Events", icon: Megaphone, color: "bg-red-900", href: "/announcements" },
    { title: "Union History", subtitle: "1948 - Present", icon: Award, color: "bg-slate-800", href: "/history" },
    { title: "Past Leaders", subtitle: "Presidents Since 1948", icon: Users, color: "bg-slate-700", href: "/past-leaders" },
    { title: "Communities", subtitle: "Clubs & Societies", icon: Users, color: "bg-emerald-800", href: "/communities" },
    { title: "The Republics", subtitle: "Halls of Residence", icon: MapPin, color: "bg-ui-dark", href: "/campus-map" },
  ];

  // Sources: Wikiquote (Wole Soyinka, quote from The Man Died, 1972, p. 13); Wikipedia: Segun Okeowo, Ali Must Go,
  // Thomas Adeoye Lambo (Adepeju), University of Ibadan.
  const giants = [
    { name: "Wole Soyinka", text: "The man dies in all who keep silent in the face of tyranny.", isQuote: true, role: "Nobel Laureate & UI Alumnus", source: "The Man Died (1972)" },
    { name: "Segun Okeowo", text: "Led the 1978 \u201cAli Must Go\u201d protests as President of the National Union of Nigerian Students.", isQuote: false, role: "NUNS President, 1978", source: "" },
    { name: "Kunle Adepeju", text: "A University of Ibadan student killed by police at a protest during Prof. Lambo\u2019s vice-chancellorship (1967\u201371).", isQuote: false, role: "Student Martyr", source: "" }
  ];

  const stats: { label: string; val: string | number | null }[] = [
    { label: "UI Founded", val: "1948" },
    { label: "Archive Documents", val: archiveCounts.documents },
    { label: "Leaders on Record", val: archiveCounts.leaders },
    { label: "Students (approx.)", val: "33k" }
  ];


  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 font-sans selection:bg-nobel-gold selection:text-white overflow-x-hidden">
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
      <header className="relative min-h-dvh flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none noise-overlay mix-blend-multiply"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
            <motion.span initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-7xl md:text-9xl font-bold tracking-tighter text-ui-blue">UNION</motion.span>
            <motion.span aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="text-6xl md:text-8xl text-nobel-gold inline-flex"><Star size={80} fill="currentColor" /></motion.span>
            <motion.span initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-7xl md:text-9xl font-serif italic text-ui-blue">Legacy</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-16 leading-relaxed">
            Platform packed with <span className="bg-slate-100 px-2 rounded-none text-ui-blue font-medium">History</span> & <span className="bg-slate-100 px-2 rounded-none text-ui-blue font-medium">Intellectualism</span>. Preserving the Aluta spirit since 1948.
          </motion.p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 -mt-8 mb-16">
            <Link to="/resources" className="inline-flex items-center gap-2 px-8 py-4 bg-ui-blue text-white text-xs font-bold uppercase tracking-widest border border-ui-blue hover:bg-nobel-gold hover:text-ui-blue transition-colors">
              Start studying <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/history" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-ui-blue text-xs font-bold uppercase tracking-widest border border-ui-blue hover:bg-slate-100 transition-colors">
              Explore the history
            </Link>
          </div>
          
          {/* Horizontal Card Scroller with Parallax */}
          <div ref={scrollRef} className="w-full relative mt-12 md:mt-20">
            <div className="flex overflow-x-auto gap-2 pb-8 px-4 no-scrollbar snap-x snap-mandatory [&>:first-child]:ml-auto [&>:last-child]:mr-auto">
              {parallaxCards.map((card, index) => (
                <ParallaxCard 
                  key={card.title}
                  index={index} 
                  progress={scrollYProgress} 
                  title={card.title} 
                  subtitle={card.subtitle} 
                  icon={card.icon} 
                  color={card.color} 
                  href={card.href} 
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Recently Visited */}
        <div className="container mx-auto px-6 pt-6">
          <RecentlyVisited />
        </div>
        
        {/* Introduction Section */}
        <section id="introduction" className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-nobel-gold/10 rounded-none blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative z-10">
            <div className="md:col-span-5">
              <div className="inline-block mb-3 px-3 py-1 bg-ui-blue/10 text-ui-blue text-xs font-bold tracking-widest uppercase rounded-none border border-ui-blue/10">About Us</div>
              <RevealHeader className="font-serif text-5xl md:text-6xl mb-6 leading-tight text-ui-blue">The Father of <br/><span className="italic text-nobel-gold">Intellectual Unionism.</span></RevealHeader>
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
        <section id="study" className="py-24 bg-white border-t border-slate-100">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500 mb-3 block">For every Uite</span>
                <RevealHeader className="font-serif text-5xl text-ui-blue">Walk into every exam <span className="italic text-nobel-gold">prepared.</span></RevealHeader>
              </div>
              <Link to="/resources" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ui-blue hover:text-nobel-gold transition-colors">
                All resources <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "AI Quiz", text: "Turn your notes into practice questions.", icon: Brain, href: "/resources/ai-quiz" },
                { title: "Flashcards", text: "Generate decks and revise faster.", icon: BookOpen, href: "/resources/flashcards" },
                { title: "Past Questions", text: "Search and practise with past papers.", icon: FileText, href: "/resources/past-questions" },
                { title: "GPA Calculator", text: "Track your CGPA and cut-off marks.", icon: Calculator, href: "/resources/gpa-calculator" },
              ].map((tool) => (
                <Link key={tool.title} to={tool.href} className="group block p-8 border border-slate-200 bg-slate-50 hover:border-nobel-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                  <tool.icon className="text-nobel-gold mb-6" size={28} aria-hidden="true" />
                  <h3 className="font-serif text-2xl text-ui-blue mb-2 group-hover:text-nobel-gold transition-colors">{tool.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tool.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Giants of Aluta Section */}
        <section className="py-24 bg-white border-y border-slate-100 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500 mb-4 block">Alumni Legacy</span>
              <RevealHeader className="font-serif text-5xl text-ui-blue">Giants of <span className="italic text-slate-500">Aluta</span></RevealHeader>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
              {giants.map((giant, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 border-l-2 border-nobel-gold bg-slate-50 flex flex-col justify-between h-full group"
                >
                  <div>
                    <Quote className="text-nobel-gold/20 mb-6 group-hover:text-nobel-gold transition-colors duration-500" size={40} />
                    <p className="text-lg font-serif italic text-ui-blue leading-relaxed mb-8">{giant.isQuote ? `\u201c${giant.text}\u201d` : giant.text}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm uppercase tracking-widest text-ui-blue">{giant.name}</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-tighter mt-1">{giant.role}</p>
                    {giant.source ? <p className="text-xs text-slate-500 italic mt-1">{giant.source}</p> : null}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="max-w-6xl mx-auto mt-10 text-xs text-slate-500 text-center">
              Sources:{" "}
              <a className="underline" href="https://en.wikiquote.org/wiki/Wole_Soyinka" target="_blank" rel="noopener noreferrer">Wikiquote: Wole Soyinka</a>,{" "}
              <a className="underline" href="https://en.wikipedia.org/wiki/Segun_Okeowo" target="_blank" rel="noopener noreferrer">Wikipedia: Segun Okeowo</a>,{" "}
              <a className="underline" href="https://en.wikipedia.org/wiki/Ali_Must_Go" target="_blank" rel="noopener noreferrer">Ali Must Go</a>,{" "}
              <a className="underline" href="https://en.wikipedia.org/wiki/Thomas_Adeoye_Lambo" target="_blank" rel="noopener noreferrer">Thomas Adeoye Lambo</a>.
            </p>
          </div>
        </section>

        {/* Timeline Section */}
        <section id="history" className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <RevealHeader className="font-serif text-5xl text-ui-blue mb-6">Historical Path</RevealHeader>
                <p className="text-lg text-slate-600 leading-relaxed font-light">The history of the Union is written in the ink of intellectualism and the sweat of struggle. Trace the defining moments.</p>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="shrink-0">
                <Link to="/history" className="block px-8 py-3 bg-ui-blue text-white rounded-none text-xs font-bold uppercase tracking-widest border border-ui-blue shadow-lg">
                  Explore full history
                </Link>
              </motion.div>
            </div>
            <TimelineDiagram />
          </div>
        </section>

        {/* Union Symbols Section */}
        <section className="py-24 bg-ui-blue text-white relative overflow-hidden">
          <div className="absolute inset-0 noise-overlay opacity-5 mix-blend-overlay"></div>
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <span className="text-nobel-gold text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Union Lore</span>
              <RevealHeader className="font-serif text-5xl mb-8">The Union <span className="italic text-slate-400">Symbols</span></RevealHeader>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 bg-white/10 flex items-center justify-center border border-white/10"><Award className="text-nobel-gold" /></div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2">The Shield</h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">Representing the defense of student rights and the preservation of welfare since the University\u2019s founding in 1948.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 bg-white/10 flex items-center justify-center border border-white/10"><ShieldCheck className="text-nobel-gold" /></div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2">The Motto</h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">"Intellectualism and Welfare" — our guiding light in every negotiation and movement.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 flex-shrink-0 bg-white/10 flex items-center justify-center border border-white/10"><Star className="text-nobel-gold" /></div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2">The First & Best</h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">A standard of excellence that permeates every faculty, hall, and student endeavor.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-12 relative overflow-hidden backdrop-blur-sm group">
              <div className="absolute -top-12 -right-12 text-white opacity-5 rotate-12 group-hover:rotate-45 transition-transform duration-1000"><Star size={300} fill="currentColor" /></div>
              <h3 className="font-serif text-2xl text-nobel-gold mb-8 uppercase tracking-widest border-b border-white/10 pb-4">Union Anthem</h3>
              <div className="font-serif text-lg text-slate-300 italic space-y-6 leading-relaxed">
                <p>The First and the Best in the land,<br/>Forever we'll stand hand in hand,<br/>With truth and with knowledge we'll lead,<br/>Meeting every student's need.</p>
                <p>Aluta! Continua!<br/>Our struggle is not in vain,<br/>Victoria! Ascerta!<br/>The Union shall rise again.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Governance Structure Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 w-full"><StructureDiagram /></div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-ui-blue text-white text-xs font-bold tracking-widest uppercase rounded-none mb-6">GOVERNANCE</div>
                <RevealHeader className="font-serif text-5xl mb-6 text-ui-blue">Power Structure</RevealHeader>
                <p className="text-xl text-slate-500 mb-6 leading-relaxed font-light italic">Checks, balances, and constitutional integrity.</p>
                <p className="text-lg text-slate-500 leading-relaxed mb-8 font-light">The <strong>CEC</strong> executes, the <strong>SRC</strong> legislates, and the <strong>Judiciary</strong> interprets. A model republic within the ivory tower.</p>
                <Link to="/governance" className="flex items-center gap-2 text-nobel-gold font-bold uppercase tracking-wider text-xs hover:text-ui-blue transition-colors group">
                  Read Legal Framework <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Halls of Residence Section */}
        <section id="halls" className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <RevealHeader className="font-serif text-5xl mb-4 text-ui-blue uppercase tracking-tighter">The Nations</RevealHeader>
              <p className="text-xs text-slate-500 uppercase tracking-[0.5em] font-bold">Halls of Residence</p>
            </div>
            <div className="max-w-6xl mx-auto"><LazyOnView minHeight={560}><CampusMap /></LazyOnView></div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-32 bg-white relative overflow-hidden border-t border-slate-100">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <div className="w-16 h-1 bg-nobel-gold mx-auto mb-12"></div>
            <RevealHeader className="text-5xl md:text-6xl font-serif text-ui-blue leading-tight mb-12">Digitizing the <span className="italic text-slate-500">Intellectual Vanguard</span> for the Next Generation.</RevealHeader>
            <p className="text-xl text-slate-500 font-light leading-relaxed mb-16">The UISU Archive is not just a repository of dates; it is a live blueprint of how the "First and Best" navigated the currents of history. We preserve the legacy so that the future can build on a solid foundation of consciousness.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="group">
                  <div className="text-3xl font-serif text-ui-blue group-hover:text-nobel-gold transition-colors">{typeof stat.val === "number" ? stat.val.toLocaleString() : (stat.val ?? "\u2014")}</div>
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
        <section className="py-12 bg-slate-50">
          <div className="container mx-auto px-6 max-w-5xl">
            <ExamCountdown />
          </div>
        </section>

        {/* Upcoming Events Section (New Feature) */}
        <section className="py-24 bg-white border-y border-slate-100">
          <div className="container mx-auto px-6">
             <div className="flex justify-between items-end mb-12">
                <div>
                   <span className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500 mb-2 block">Calendar</span>
                   <h2 className="font-serif text-4xl text-ui-blue">Upcoming <span className="italic text-nobel-gold">Events</span></h2>
                </div>
                <Link to="/events" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ui-blue hover:text-nobel-gold transition-colors">
                  View Full Calendar <ArrowRight size={14} />
                </Link>
             </div>

             {eventsLoading ? (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="p-8 border border-slate-100 bg-slate-50">
                     <Skeleton className="h-5 w-20 mb-4" />
                     <Skeleton className="h-8 w-full mb-2" />
                     <Skeleton className="h-4 w-24" />
                   </div>
                 ))}
               </div>
             ) : eventsError ? (
               <div className="text-center py-12 text-slate-600" role="alert">
                 <p className="text-sm mb-4">We couldn't load upcoming events right now.</p>
                 <button type="button" onClick={() => fetchUpcomingEvents()} className="px-6 py-2 border border-ui-blue text-ui-blue text-xs font-bold uppercase tracking-widest hover:bg-ui-blue hover:text-white transition-colors">Try again</button>
               </div>
             ) : upcomingEvents.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {upcomingEvents.map((event) => (
                   <Link key={event.id} to="/events" className="group block p-8 border border-slate-100 bg-slate-50 hover:border-nobel-gold/50 transition-colors relative overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-nobel-gold">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Calendar size={64} />
                      </div>
                      <div className="relative z-10">
                        <span className="px-3 py-1 bg-ui-blue/5 text-ui-blue text-xs font-bold uppercase tracking-widest rounded-full mb-4 inline-block">{event.category}</span>
                        <h3 className="font-serif text-2xl text-ui-blue mb-2 group-hover:text-nobel-gold transition-colors">{event.title}</h3>
                        <p className="text-sm font-bold text-slate-500 flex items-center gap-2">
                          <Calendar size={14} /> {event.date}
                        </p>
                      </div>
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
        <section className="py-24 bg-white border-t border-slate-200">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5 relative min-h-[400px] bg-slate-50 rounded-none overflow-hidden shadow-sm border border-slate-200 group">
              <LazyOnView className="absolute inset-0" minHeight={0}><TowerScene /></LazyOnView>
              <div className="absolute inset-0 bg-ui-blue/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-none border border-slate-200 text-center">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Iconic Architecture</span>
                <p className="font-serif text-lg text-ui-blue">The Tower of Ibadan</p>
              </div>
            </div>
            <div className="md:col-span-7 flex flex-col justify-center">
              <RevealHeader className="font-serif text-5xl mb-8 text-ui-blue">Campus Culture</RevealHeader>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed font-light">Life as a Uite is unique. From the gyration at the SUB to the quiet study sessions at Kenneth Dike Library. The halls are nations with their own rich traditions.</p>
              <div className="p-8 bg-slate-50 border-l-4 border-nobel-gold rounded-none shadow-inner">
                <p className="font-serif italic text-2xl text-ui-blue mb-4 leading-relaxed">"The greatest weapon against tyranny is the sharp mind of the intellectual."</p>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">System Command Vanguard</p>
              </div>
            </div>
          </div>
        </section>

        {/* Executives Preview Section */}
        <section className="py-24 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <Star className="text-nobel-gold w-6 h-6" fill="currentColor" />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500">Leadership</span>
                </div>
                <RevealHeader className="font-serif text-5xl text-ui-blue">Meet The <span className="italic text-slate-500">Executives</span></RevealHeader>
              </div>
            </div>

            {executivesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <Skeleton className="aspect-square w-full" />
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
                <button type="button" onClick={() => fetchExecutives()} className="px-6 py-2 border border-ui-blue text-ui-blue text-xs font-bold uppercase tracking-widest hover:bg-ui-blue hover:text-white transition-colors">Try again</button>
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
                className="inline-flex items-center gap-3 px-8 py-4 bg-ui-blue text-white font-bold uppercase tracking-widest text-xs rounded-none hover:bg-nobel-gold transition-colors group"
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

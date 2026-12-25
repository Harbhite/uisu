import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Search, X, Heart, Plus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAdminCheck } from '@/hooks/useAdminCheck';
import { SEO } from '@/components/SEO';
import { InksVaultSkeleton } from '@/components/skeletons/InksVaultSkeleton';
import { Json } from '@/integrations/supabase/types';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { useHapticFeedback } from '@/hooks/useHapticFeedback';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

interface InksPiece {
  id: string;
  type: 'Article' | 'Blog' | 'Report' | 'Essay' | 'Poetry' | 'Opinion' | 'Interview' | 'Fiction';
  title: string;
  author_name: string;
  author_role: string | null;
  created_at: string;
  summary: string | null;
  user_id: string | null;
  cover_image: string | null;
  is_published: boolean;
  content: Json;
  tags: string[] | null;
  view_count: number;
}

interface EditorBlock {
  data?: {
    text?: string;
    items?: (string | { content: string })[];
  };
}

// Calculate reading time from EditorJS content
const calculateReadingTime = (content: Json): number => {
  if (!content || typeof content !== 'object' || Array.isArray(content)) return 1;
  const blocks = (content as { blocks?: EditorBlock[] }).blocks;
  if (!blocks) return 1;
  
  let wordCount = 0;
  blocks.forEach((block) => {
    if (block.data?.text) {
      wordCount += block.data.text.split(/\s+/).filter((w: string) => w.length > 0).length;
    }
    if (block.data?.items) {
      block.data.items.forEach((item) => {
        const text = typeof item === 'string' ? item : item.content || '';
        wordCount += text.split(/\s+/).filter((w: string) => w.length > 0).length;
      });
    }
  });
  
  const wordsPerMinute = 200;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
};

const InksVaultPage = () => {
  const navigate = useNavigate();
  const { isStaff } = useAdminCheck();
  const { triggerHoverFeedback, triggerClickFeedback } = useHapticFeedback();
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [pieces, setPieces] = useState<InksPiece[]>([]);
  const [drafts, setDrafts] = useState<InksPiece[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [activeTab, setActiveTab] = useState<string>('published');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});

  const handleCardHover = useCallback(() => {
    triggerHoverFeedback();
  }, [triggerHoverFeedback]);

  const handleCardClick = useCallback((callback: () => void) => {
    triggerClickFeedback();
    callback();
  }, [triggerClickFeedback]);

  const categories = ['All', 'Article', 'Blog', 'Report', 'Essay', 'Poetry', 'Opinion', 'Interview', 'Fiction'];

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      const { data: publishedData, error: publishedError } = await supabase
        .from('ink_pieces')
        .select('id, type, title, author_name, author_role, created_at, summary, user_id, cover_image, is_published, content, tags, view_count')
        .eq('is_published', true)
        .order('created_at', { ascending: false });

      if (!publishedError && publishedData) {
        setPieces(publishedData as InksPiece[]);
        
        const pieceIds = publishedData.map(p => p.id);
        const entries = await Promise.all(pieceIds.map(async (id) => {
          const { data } = await supabase.rpc('get_public_ink_like_count', { p_piece_id: id });
          return [id, data || 0] as const;
        }));
        const counts: Record<string, number> = Object.fromEntries(entries);
        setLikeCounts(counts);
      }

      if (user) {
        const { data: draftData, error: draftError } = await supabase
          .from('ink_pieces')
          .select('id, type, title, author_name, author_role, created_at, summary, user_id, cover_image, is_published, content, tags, view_count')
          .eq('is_published', false)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (!draftError && draftData) {
          setDrafts(draftData as InksPiece[]);
        }
      }

      setLoading(false);
    };
    fetchData();
  }, []);

  const filterPieces = (list: InksPiece[]) => {
    let filtered = filter === 'All' ? list : list.filter(p => p.type === filter);
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.author_name.toLowerCase().includes(query) ||
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }
    
    return filtered;
  };

  const sortPieces = (list: InksPiece[]) => {
    if (sortBy === 'popular') {
      return [...list].sort((a, b) => (likeCounts[b.id] || 0) - (likeCounts[a.id] || 0));
    }
    return list;
  };

  const filteredPieces = sortPieces(filterPieces(pieces));
  const filteredDrafts = filterPieces(drafts);

  const canEdit = (piece: InksPiece) => {
    return isStaff || (user && piece.user_id === user.id);
  };

  const list = activeTab === 'drafts' ? filteredDrafts : filteredPieces;
  const isDraft = activeTab === 'drafts';
  const open = (p: InksPiece) => handleCardClick(() =>
    navigate(isDraft ? `/admin/inks-vault/edit/${p.id}` : `/inks-vault/piece/${p.id}`));

  if (loading) return <InksVaultSkeleton />;

  const rail = 'mx-auto max-w-[1112px] border-x border-[var(--rule)]';
  const primary = 'inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#fa5d19] px-3 text-sm font-medium text-white shadow-[inset_0_-6px_12px_rgba(250,29,25,.2),0_2px_4px_rgba(250,93,25,.12)] active:scale-[.995]';
  const tab = (on: boolean) => `h-7 rounded-md px-2.5 text-[13px] font-medium ${on ? 'bg-[var(--sel)] text-[var(--ink)]' : 'text-[var(--muted)]'}`;
  const mono = 'font-["Geist_Mono",ui-monospace,monospace] text-xs uppercase';
  const plume = Array.from({ length: 16 }, (_, r) =>
    ' '.repeat(16 - r) + Array.from({ length: r + 2 }, (_, c) => '.:+x'[(r * 3 + c * 5) % 4]).join(' ')).join('\n');

  return (
    <div className="iv min-h-screen bg-[var(--canvas)] px-4 pt-20 text-[var(--ink)]">
      <style>{`.iv{--canvas:#f9f9f9;--ink:#262626;--muted:#727272;--rule:#ededed;--sel:#eaeaea;--panel:#fff;font-family:Inter,system-ui,sans-serif}
.dark .iv{--canvas:#161616;--ink:#ededed;--muted:#a3a3a3;--rule:#2b2b2b;--sel:#2e2e2e;--panel:#1e1e1e}
.iv h1,.iv h2,.iv h3{font-family:Inter,system-ui,sans-serif;font-weight:500;letter-spacing:-.01em}
.iv-grid{background-image:linear-gradient(var(--rule) 1px,transparent 1px),linear-gradient(90deg,var(--rule) 1px,transparent 1px);background-size:102px 102px;background-position:center top}`}</style>
      <SEO
        title="Inks Vault"
        description="Explore articles, essays, poetry, and reports from the University of Ibadan Students' Union. A collection of student voices and intellectual discourse."
        image="/og/pages-screenshot/inks-vault.png"
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Inks Vault', url: '/inks-vault' }]}
      />

      <header className={`${rail} iv-grid border-b px-4 py-20 text-center`}>
        <h1 className="mx-auto max-w-2xl text-4xl leading-tight sm:text-6xl sm:leading-[64px]">
          Inks Vault. Where UI students <span className="text-[#fa5d19]">put it in ink.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[var(--muted)]">Essays, poetry, reports and opinion from the Students’ Union community.</p>
        <div className="mt-8 flex justify-center gap-3">
          {user && <button className={primary} onClick={() => navigate('/admin/inks-vault/new')}><Plus size={16} /> Write something</button>}
          <button className="h-9 rounded-[10px] bg-[var(--sel)] px-3 text-sm font-medium" onClick={() => navigate('/')}>Back to home</button>
        </div>

        <div className="mx-auto mt-6 max-w-[552px] rounded-[20px] bg-[var(--panel)] p-4 text-left shadow-[0_0_0_1px_rgba(0,0,0,.05),0_32px_32px_-20px_rgba(0,0,0,.06)]">
          <label className="flex items-center gap-2 pb-4">
            <Search size={18} className="text-[var(--muted)]" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} aria-label="Search pieces"
              placeholder="Search title, author or tag" className="w-full bg-transparent outline-none focus-visible:underline" />
            {searchQuery && <button aria-label="Clear search" onClick={() => setSearchQuery('')}><X size={16} /></button>}
          </label>
          <div className="flex flex-wrap items-center gap-1">
            <button className={tab(sortBy === 'latest')} onClick={() => setSortBy('latest')}>Latest</button>
            <button className={tab(sortBy === 'popular')} onClick={() => setSortBy('popular')}>Most liked</button>
            {user && <span className="ml-auto flex gap-1">
              <button className={tab(!isDraft)} onClick={() => setActiveTab('published')}>Published {pieces.length}</button>
              <button className={tab(isDraft)} onClick={() => setActiveTab('drafts')}>My drafts {drafts.length}</button>
            </span>}
          </div>
        </div>
      </header>

      <nav className={`${rail} flex overflow-x-auto border-b`} aria-label="Categories">
        {categories.map((c) => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
            className={`shrink-0 flex-1 border-r border-[var(--rule)] px-5 py-4 text-sm ${filter === c ? 'text-[#fa5d19]' : 'text-[var(--muted)]'}`}>{c}</button>
        ))}
      </nav>

      <p className={`${rail} ${mono} border-b px-7 py-6 text-[var(--muted)]`}>
        <span className="text-[#fa5d19]">[ {list.length} ]</span> {filter === 'All' ? 'pieces' : filter} {isDraft ? 'in draft' : 'in the vault'}
      </p>

      <motion.main key={activeTab} variants={containerVariants} initial="hidden" animate="visible"
        className={`${rail} grid border-b md:grid-cols-2 lg:grid-cols-3`}>
        {list.map((p) => (
          <motion.article key={p.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} onHoverStart={handleCardHover} onClick={() => open(p)}
            className="group relative flex cursor-pointer flex-col border-b border-r border-[var(--rule)] bg-[var(--canvas)] p-7">
            {p.cover_image && <img src={p.cover_image} alt="" loading="lazy" className="mb-5 aspect-[16/9] w-full rounded-xl object-cover" />}
            <p className="text-[13px] font-medium text-[var(--muted)]">{p.type}, {calculateReadingTime(p.content)} min read</p>
            <h3 className="mt-3 text-xl leading-snug group-hover:text-[#fa5d19]">
              <button className="text-left" onClick={(e) => { e.stopPropagation(); open(p); }}>{p.title}</button>
            </h3>
            {p.summary && <p className="mt-2 line-clamp-3 text-sm leading-5 text-[var(--muted)]">{p.summary}</p>}
            <div className="mt-auto flex items-center justify-between pt-6 text-sm">
              {p.user_id
                ? <Link to={`/profile/${p.user_id}`} onClick={(e) => e.stopPropagation()} className="hover:text-[#fa5d19]">{p.author_name}</Link>
                : <span>{p.author_name}</span>}
              <span className="flex items-center gap-3 text-[var(--muted)]">
                {!isDraft && <span className="flex items-center gap-1"><Heart size={14} />{likeCounts[p.id] || 0}</span>}
                {(isStaff || (user && p.user_id === user.id)) && (
                  <button aria-label="Edit piece" onClick={(e) => { e.stopPropagation(); navigate(`/admin/inks-vault/edit/${p.id}`); }}><Pencil size={14} /></button>
                )}
              </span>
            </div>
          </motion.article>
        ))}
        {!list.length && <p className="col-span-full py-20 text-center text-[var(--muted)]">
          {isDraft && !drafts.length ? 'No drafts yet.' : 'Nothing matches. Try another word or category.'}</p>}
      </motion.main>

      <section className={`${rail} iv-grid relative overflow-hidden border-b px-4 py-24 text-center`}>
        {['left-0', 'right-0 -scale-x-100'].map((side) => (
          <pre key={side} aria-hidden className={`absolute bottom-0 ${side} hidden text-[8px] leading-[9px] text-[#fa5d19]/40 md:block`}>{plume}</pre>
        ))}
        <h2 className="text-4xl">Got something to say?</h2>
        <button className={`${primary} mt-6`} onClick={() => navigate(user ? '/admin/inks-vault/new' : '/auth')}>{user ? 'Start writing' : 'Sign in to write'}</button>
      </section>
    </div>
  );
};

export default InksVaultPage;

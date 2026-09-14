import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate, useParams, Outlet } from 'react-router-dom'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, getAuth } from 'firebase/auth'
import { initializeApp } from 'firebase/app'
import { collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import * as Icons from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { auth, db, config } from './firebase'
import { TRACKS, trackRoadmaps, staticRoadmap } from './roadmapData'
import './styles.css'

const AppContext = createContext(null)
const useApp = () => useContext(AppContext)
const icon = (name, props={}) => { const C = Icons[name] || Icons.Circle; return <C {...props}/> }
const cache = { winners: null };
const getWinnerSecret = (email) => `gdgc_khazana_${email.toLowerCase().trim()}_2025!`;

function YoutubeIcon({size=20, className=""}){
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{minHeight:'100vh',background:'#090b12',color:'#f4f7ff',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:20,textAlign:'center'}}>
          <h2 style={{fontSize:24,marginBottom:12,color:'#ff6b6b'}}>Something went wrong</h2>
          <p style={{color:'#9ea7b6',maxWidth:480,marginBottom:20}}>{this.state.error?.message || 'An unexpected error occurred.'}</p>
          <button onClick={()=>window.location.assign('/roadmap/web-dev')} style={{padding:'10px 18px',background:'#d9ff58',color:'#090b12',border:'none',borderRadius:8,fontWeight:700,cursor:'pointer'}}>
            Return to Roadmaps
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Provider({children}) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper to verify winner status against Firestore
  const checkWinnerRecord = async (email) => {
    try {
      const snap = await getDoc(doc(db, 'winners', email.toLowerCase().trim()));
      if (snap.exists() && snap.data()?.active === true) {
        return {
          uid: email.toLowerCase().trim(),
          email: email.toLowerCase().trim(),
          name: snap.data()?.name || email.split('@')[0],
          active: true,
          admin: false
        };
      }
    } catch (e) {
      console.warn("Winner record check error:", e);
    }
    return null;
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async u => {
      // 1. If Firebase Auth user is an Admin
      if (u) {
        try {
          const token = await u.getIdTokenResult(true);
          if (token.claims.admin) {
            setUser(u);
            setProfile({
              uid: u.uid,
              email: u.email,
              name: 'Admin',
              active: true,
              admin: true
            });
            setLoading(false);
            return;
          }
        } catch (e) {
          console.error("Admin claims check error:", e);
        }
      }

      // 2. Check localStorage for persistent winner session
      const savedEmail = localStorage.getItem('gdgc_winner_email');
      if (savedEmail) {
        const winnerProfile = await checkWinnerRecord(savedEmail);
        if (winnerProfile) {
          setUser({ uid: winnerProfile.email, email: winnerProfile.email, displayName: winnerProfile.name });
          setProfile(winnerProfile);
          setLoading(false);
          return;
        } else {
          localStorage.removeItem('gdgc_winner_email');
        }
      }

      // 3. Fallback if Firebase user has an active winner document
      if (u && u.email) {
        const winnerProfile = await checkWinnerRecord(u.email);
        if (winnerProfile) {
          setUser(u);
          setProfile(winnerProfile);
          setLoading(false);
          return;
        }
      }

      setUser(null);
      setProfile(null);
      setLoading(false);
    });

    return unsub;
  }, []);

  const loginWinner = async (email) => {
    const normalized = email.trim().toLowerCase();
    const snap = await getDoc(doc(db, 'winners', normalized));
    if (!snap.exists()) {
      throw new Error('This email is not registered as a GDGC winner. Access is exclusive to challenge winners.');
    }
    if (snap.data()?.active !== true) {
      throw new Error('Your winner access is currently inactive. Please contact your GDGC lead.');
    }

    // Attempt background Firebase Auth registration/login with internal deterministic password
    const internalPass = getWinnerSecret(normalized);
    try {
      await signInWithEmailAndPassword(auth, normalized, internalPass);
    } catch (e1) {
      try {
        await createUserWithEmailAndPassword(auth, normalized, internalPass);
      } catch (e2) {
        // Safe to ignore, session is verified via Firestore
      }
    }

    localStorage.setItem('gdgc_winner_email', normalized);
    const p = {
      uid: normalized,
      email: normalized,
      name: snap.data()?.name || normalized.split('@')[0],
      active: true,
      admin: false
    };
    setUser({ uid: normalized, email: normalized, displayName: p.name });
    setProfile(p);
    return p;
  };

  const logout = async () => {
    localStorage.removeItem('gdgc_winner_email');
    cache.winners = null;
    setUser(null);
    setProfile(null);
    try {
      await signOut(auth);
    } catch (e) {}
  };

  return (
    <AppContext.Provider value={{ user, profile, loading, loginWinner, logout }}>
      {children}
    </AppContext.Provider>
  );
}

function Protected({kind,children}) { 
  const {user,profile,loading}=useApp(); 
  if(loading || (user && !profile)) return <div className="min-h-screen bg-[#0b0e15] flex items-center justify-center text-[#d9ff58]"><Icons.Loader2 className="animate-spin" size={32}/></div>; 
  if(!user) return <Navigate to={kind==='admin'?'/admin/login':'/login'} replace/>; 
  if(kind==='admin'&&!profile?.admin) return <Navigate to="/denied" replace/>; 
  if(kind==='winner'&&(!profile?.active||profile?.admin)) return <Navigate to="/denied" replace/>; 
  return children 
}

function Brand({onClick}){
  return (
    <Link className="brand" to="/" onClick={onClick}>
      <span className="brand-mark">&lt;/&gt;</span>
      <span>GDGC <span className="dot">Khazana</span></span>
    </Link>
  );
}

function Landing(){
  return (
    <main className="landing">
      <nav>
        <Brand/>
        <div className="nav-actions">
          <Link to="/login" className="text-link">Winner login</Link>
          <Link to="/admin/login" className="button ghost">Admin</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} className="eyebrow">
          <Icons.Sparkles size={14}/> GDGC EXCLUSIVE TECH CURRICULUM
        </motion.div>
        <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.08}}>
          GDGC Khazana.<br/><em>Your Tech & Engineering Treasure.</em>
        </motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.18}}>
          An exclusive full-horizon tech treasure chest for Google Developer Groups on Campus members and winners — master Web Development, Cloud Computing, DSA, Cybersecurity, AI/ML, and Android.
        </motion.p>
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.25}} className="hero-actions">
          <Link to="/login" className="button primary">
            Access your roadmap <Icons.ArrowUpRight size={17}/>
          </Link>
          <a href="#tracks" className="button soft">Explore Tech Tracks</a>
        </motion.div>
      </section>

      {/* Roadmap Preview Bar */}
      <section className="locked-preview">
        <div className="preview-top">
          <span><Icons.LockKeyhole size={14}/> 6 TECH DOMAINS PREVIEW</span>
          <span className="live-dot">GDGC COHORT ONLY</span>
        </div>
        <div className="path-preview-wrapper">
          <div className="path-preview">
            {['Web Dev','Cloud','DSA','Cybersecurity','AI / ML','Android'].map((x,i)=>(
              <React.Fragment key={x}>
                <div className={'preview-node n'+i}>
                  {i>1?<Icons.Lock size={14}/>:<Icons.Check size={14}/>}
                  <b>{x}</b>
                </div>
                {i<5&&<div className="path-line"/>}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="preview-blur">
          <Icons.Lock size={20}/>
          <b>Your engineering future is protected</b>
          <span>Win GDGC challenges and hackathons to unlock the complete treasure roadmaps.</span>
        </div>
      </section>

      {/* 6 Tech Tracks Showcase Grid */}
      <section id="tracks" className="max-w-6xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center mb-10">
          <span className="eyebrow justify-center mb-2">CURATED DISCIPLINES</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">6 Specialized Tech Roadmaps</h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-2">
            Structured step-by-step curricula curated by Google Developer Groups on Campus mentors to turn learners into production-grade engineers.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TRACKS.map(t => (
            <div key={t.id} className="p-6 rounded-2xl bg-[#111622] border border-white/10 hover:border-[#d9ff58]/50 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    t.tone === 'cyan' ? 'bg-cyan-500/10 text-cyan-400' :
                    t.tone === 'sky' ? 'bg-sky-500/10 text-sky-400' :
                    t.tone === 'amber' ? 'bg-amber-500/10 text-amber-400' :
                    t.tone === 'rose' ? 'bg-rose-500/10 text-rose-400' :
                    t.tone === 'violet' ? 'bg-violet-500/10 text-violet-400' :
                    'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {icon(t.icon, {size: 22})}
                  </div>
                  <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
                    {t.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#d9ff58] transition-colors mb-2">{t.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{t.summary}</p>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-4 border-t border-white/5">
                <span>{t.stageCount} Focused Stages</span>
                <span className="text-[#d9ff58] flex items-center gap-1">Cohort Access <Icons.Lock size={12}/></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How Access Works */}
      <section id="how" className="how">
        <div>
          <span className="eyebrow">HOW ACCESS WORKS</span>
          <h2>Built for GDGC community developers.</h2>
        </div>
        <div className="steps">
          {[
            ['01','Compete & Build','Participate in GDGC hackathons, study jams, and coding challenges.'],
            ['02','Get Selected','Winners receive exclusive private credentials to the GDGC Khazana vault.'],
            ['03','Master All Tracks','Learn with focused roadmaps across Web, Cloud, DSA, Cyber, AI/ML, and Android.']
          ].map(([n,t,d])=>(
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Login({admin=false}) { 
  const nav=useNavigate(); 
  const {user, profile, loginWinner}=useApp(); 
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false); 

  useEffect(()=>{
    if(user&&profile){
      nav(profile.admin?'/admin/winners':'/roadmap/web-dev');
    }
  },[user,profile,nav]); 

  async function submit(e){
    e.preventDefault();
    setBusy(true);
    setError('');
    const normalizedEmail = email.trim().toLowerCase();

    if(admin){
      try{
        await signInWithEmailAndPassword(auth, normalizedEmail, password); 
        const token = await auth.currentUser.getIdTokenResult(true); 
        if(!token.claims.admin){
          await signOut(auth);
          throw new Error('This account does not have administrator access.');
        } 
      }catch(err){
        setError(err.message || 'Access could not be confirmed. Please check your credentials.');
        setBusy(false);
      }
    } else {
      // Winner login: EMAIL ONLY!
      try {
        await loginWinner(normalizedEmail);
        nav('/roadmap/web-dev');
      } catch(err) {
        setError(err.message || 'Could not verify winner access.');
        setBusy(false);
      }
    }
  } 

  return (
    <main className="auth-page">
      <Link className="back" to="/">
        <Icons.ArrowLeft size={16}/> Back to home
      </Link>
      <section className="auth-card">
        <div className="auth-icon">{admin?<Icons.ShieldCheck/>:<Icons.Trophy/>}</div>
        <span className="eyebrow">{admin?'ADMINISTRATOR':'GDGC WINNER'} ACCESS</span>
        <h1>{admin?'Control the cohort.':'Welcome to GDGC Khazana.'}</h1>
        <p>
          {admin
            ? 'Sign in with your authorized administrator account.'
            : 'Enter your registered winner email to unlock all tech roadmaps.'}
        </p>
        <form onSubmit={submit}>
          <label>
            Email address
            <input 
              type="email" 
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              placeholder={admin ? "admin@example.com" : "winner@student.edu"} 
              autoComplete="email"
              required
              autoFocus
            />
          </label>
          {admin && (
            <label>
              Password
              <input 
                type="password" 
                value={password} 
                onChange={e=>setPassword(e.target.value)} 
                placeholder="••••••••" 
                autoComplete="current-password"
                required
              />
            </label>
          )}
          {error&&<div className="form-error"><Icons.CircleAlert size={16}/>{error}</div>}
          <button className="button primary full" disabled={busy}>
            {busy?'Verifying…':admin?'Enter admin space':'Unlock GDGC Khazana'} <Icons.ArrowRight size={16}/>
          </button>
        </form>
        <small>
          {admin
            ? 'Administrator privileges are protected by Firebase Auth custom claims.'
            : 'No password required. Your email is verified directly against the GDGC winners cohort.'}
        </small>
      </section>
    </main>
  );
}

function useAntiSharing(isActive) {
  useEffect(() => {
    if (!isActive) return;
    const prevent = e => e.preventDefault();
    const preventKeys = e => { if ((e.ctrlKey || e.metaKey) && ['c', 'p', 's'].includes(e.key.toLowerCase())) e.preventDefault(); };
    document.addEventListener('contextmenu', prevent);
    document.addEventListener('keydown', preventKeys);
    document.body.style.userSelect = 'none'; document.body.style.webkitUserSelect = 'none'; document.body.style.webkitUserDrag = 'none';
    return () => {
      document.removeEventListener('contextmenu', prevent);
      document.removeEventListener('keydown', preventKeys);
      document.body.style.userSelect = ''; document.body.style.webkitUserSelect = ''; document.body.style.webkitUserDrag = '';
    };
  }, [isActive]);
}

function Shell({admin=false,children}) {
  const {profile, logout}=useApp();
  const nav=useNavigate();
  const location=useLocation();
  const [drawerOpen, setDrawerOpen]=useState(false);
  useAntiSharing(!admin);

  // Close drawer upon route change
  useEffect(()=>{
    setDrawerOpen(false);
  },[location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(()=>{
    if(drawerOpen){
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  },[drawerOpen]);

  return (
    <div className="shell">
      {/* Top Mobile Bar (visible on < 1024px) */}
      <header className="mobile-top-bar">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={()=>setDrawerOpen(!drawerOpen)}
          aria-label="Toggle navigation menu"
        >
          {drawerOpen ? <Icons.X size={20}/> : <Icons.Menu size={20}/>}
        </button>
        <Brand onClick={()=>setDrawerOpen(false)}/>
        <div className="avatar" title={profile?.name || 'User'}>
          {profile?.name?.[0] || (admin?'A':'W')}
        </div>
      </header>

      {/* Backdrop for Mobile Drawer */}
      {drawerOpen && (
        <div
          className="sidebar-backdrop"
          onClick={()=>setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={drawerOpen ? 'open' : ''}>
        <div className="sidebar-header">
          <Brand onClick={()=>setDrawerOpen(false)}/>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={()=>setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <Icons.X size={18}/>
          </button>
        </div>

        {admin ? (
          <>
            <div className="side-label">ADMIN SPACE</div>
            <Link
              to="/admin/winners"
              className={`side-link ${location.pathname.startsWith('/admin') ? 'active' : ''}`}
              onClick={()=>setDrawerOpen(false)}
            >
              {icon('Users', {size: 18})}
              Winners Management
            </Link>
          </>
        ) : (
          <>
            <div className="side-label">TECH TRACKS</div>
            <div className="flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-230px)] pr-1">
              {TRACKS.map(t => {
                const isActive = location.pathname.startsWith(`/roadmap/${t.id}`) ||
                  (location.pathname === '/roadmap' && t.id === 'web-dev');
                return (
                  <Link
                    key={t.id}
                    to={`/roadmap/${t.id}`}
                    className={`side-link ${isActive ? 'active' : ''}`}
                    onClick={()=>setDrawerOpen(false)}
                  >
                    {icon(t.icon, {size: 18})}
                    <span>{t.name}</span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        <button
          className="logout"
          onClick={async ()=>{
            setDrawerOpen(false);
            await logout();
            nav('/');
          }}
        >
          <Icons.LogOut size={18}/>
          Sign out
        </button>

        <div className="side-user">
          <div className="avatar">{profile?.name?.[0] || (admin?'A':'W')}</div>
          <div className="min-w-0 flex-1">
            <b className="truncate">{profile?.name || 'Member'}</b>
            <small className="truncate">{admin?'Administrator':'GDGC Winner'}</small>
          </div>
        </div>
      </aside>

      {/* Content View Area */}
      <div className="content">
        {!admin&&<Watermark/>}
        {children}
      </div>
    </div>
  );
}

function Watermark(){
  const {profile}=useApp();
  return (
    <div className="watermark">
      {Array.from({length:36},(_,i)=>(
        <span key={i}>GDGC KHAZANA • {profile?.name?.toUpperCase() || 'MEMBER'} • {profile?.uid?.slice(0,7) || 'VERIFIED'} </span>
      ))}
    </div>
  );
}

function Header({eyebrow,title,children}){
  return (
    <header className="page-header">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      {children}
    </header>
  );
}

function Roadmap(){
  const { trackId = 'web-dev' } = useParams();
  const currentTrack = TRACKS.find(t => t.id === trackId) || TRACKS[0];
  const stages = trackRoadmaps[currentTrack.id] || [];

  return (
    <>
      <Header eyebrow={`GDGC KHAZANA · ${currentTrack.badge}`} title={`${currentTrack.name} Roadmap`}>
        <div className="status-pill"><Icons.ShieldCheck size={15}/>GDGC Verified Access</div>
      </Header>

      {/* Track Selector Bar (Tabs) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {TRACKS.map(t => {
          const isActive = t.id === currentTrack.id;
          return (
            <Link
              key={t.id}
              to={`/roadmap/${t.id}`}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all whitespace-nowrap border ${
                isActive
                  ? 'bg-[#d9ff58] text-[#090b12] font-bold border-[#d9ff58] shadow-lg shadow-[#d9ff58]/10'
                  : 'bg-[#121722] text-slate-400 border-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              {icon(t.icon, {size: 14})}
              <span>{t.shortName}</span>
            </Link>
          );
        })}
      </div>

      {/* Track Hero Banner */}
      <section className="mb-8 p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-[#141b27] via-[#101521] to-[#121c17] border border-white/10">
        <div className="max-w-3xl">
          <span className="text-[#d9ff58] font-mono text-xs tracking-wider uppercase font-semibold flex items-center gap-2 mb-2">
            <Icons.Sparkles size={14}/> {currentTrack.badge} Specialization
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
            {currentTrack.name} Curriculum
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
            {currentTrack.summary}
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5"><Icons.Layers size={14} className="text-[#d9ff58]"/> {stages.length} Focused Stages</span>
            <span className="flex items-center gap-1.5"><Icons.CheckCircle size={14} className="text-[#d9ff58]"/> Structured GDGC Path</span>
            <span className="flex items-center gap-1.5"><Icons.Shield size={14} className="text-[#d9ff58]"/> {currentTrack.status}</span>
          </div>
        </div>
      </section>

      {/* Notice for tracks waiting on resources */}
      {currentTrack.id !== 'web-dev' && (
        <div className="mb-6 p-4 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs flex items-center gap-3">
          <Icons.Info size={18} className="flex-none text-sky-400"/>
          <span>
            <b>Curriculum Stages Initialized:</b> The structured stages for {currentTrack.name} are loaded below. Video resources curated by GDGC leads will be linked here shortly!
          </span>
        </div>
      )}

      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <span className="text-[11px] font-mono text-[#d9ff58] tracking-widest uppercase">{currentTrack.shortName} MODULES</span>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">Curriculum Stages</h2>
        </div>
        <span className="text-slate-400 text-xs font-mono">{stages.length} Stages</span>
      </div>

      <div className="timeline">
        {stages.map((m) => (
          <Link to={`/roadmap/${currentTrack.id}/${m.id}`} key={m.id} className="module-card available">
            <div className="module-card-header">
              <div className="module-num">{String(m.order).padStart(2,'0')}</div>
              <div className={'module-icon ' + m.tone}>{icon(m.icon, {size: 20})}</div>
              <div className="sm:hidden text-xs font-mono text-slate-400 uppercase tracking-wider">{m.subtitle}</div>
            </div>
            <div className="module-main">
              <div className="module-top hidden sm:flex">
                <span>{m.subtitle}</span>
              </div>
              <h2>{m.title}</h2>
              <p>{m.summary}</p>
              <div className="module-meta hidden sm:flex">
                {m.isBackend ? (
                  <span><Icons.Server size={15}/>2 Tracks: Node.js & Java FullStack</span>
                ) : m.resources && m.resources.length > 0 ? (
                  <span><Icons.Tv size={15}/>{m.resources.length} Curated YouTube Tutorials</span>
                ) : (
                  <span><Icons.Clock size={15}/>Resources being curated by GDGC leads</span>
                )}
              </div>
            </div>
            <div className="module-footer">
              <div className="module-meta sm:hidden">
                {m.isBackend ? (
                  <span><Icons.Server size={14}/>2 Tracks</span>
                ) : m.resources && m.resources.length > 0 ? (
                  <span><Icons.Tv size={14}/>{m.resources.length} Tutorials</span>
                ) : (
                  <span><Icons.Clock size={14}/>Curating</span>
                )}
              </div>
              <div className="module-action">
                View stage <Icons.ArrowRight size={16}/>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function Module(){
  const { trackId = 'web-dev', id } = useParams();
  const currentTrack = TRACKS.find(t => t.id === trackId) || TRACKS[0];
  const stages = trackRoadmaps[currentTrack.id] || trackRoadmaps['web-dev'];
  const m = stages.find(x => x.id === id) || stages[0];

  return (
    <>
      <Link className="crumb" to={`/roadmap/${currentTrack.id}`}>
        <Icons.ArrowLeft size={15}/> Back to {currentTrack.name} Roadmap
      </Link>

      <section className="module-hero">
        <div className={'module-icon large ' + m.tone}>
          {icon(m.icon, {size: 26})}
        </div>
        <span className="eyebrow">
          STAGE {String(m.order).padStart(2,'0')} · {currentTrack.shortName} · {m.subtitle}
        </span>
        <h1>{m.title}</h1>
        <p>{m.summary}</p>
        <div className="module-stat">
          {m.isBackend ? (
            <span><Icons.Server size={15}/> Choose Node.js or Java FullStack</span>
          ) : m.resources && m.resources.length > 0 ? (
            <span><Icons.Tv size={15}/> {m.resources.length} Recommended Courses</span>
          ) : (
            <span><Icons.Sparkles size={15}/> Video tutorials releasing soon</span>
          )}
        </div>
      </section>

      <div className="detail-card mt-6 sm:mt-8">
        {m.isBackend ? (
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-2 text-white">Backend Specialization Options</h2>
            <p className="lead mb-6">Choose one backend path to specialize in:</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
              {m.options?.map((opt, i) => (
                <div key={i} className="p-5 sm:p-6 rounded-2xl bg-[#121722] border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-[#d9ff58] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-[#d9ff58]/10">
                        Option {i + 1}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{opt.subtitle}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{opt.name}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed mb-6">{opt.desc}</p>

                    <h4 className="text-xs font-mono uppercase text-slate-400 mb-3 flex items-center gap-2">
                      <Icons.Tv size={14} className="text-[#d9ff58]"/> Recommended Tutorials
                    </h4>
                    <div className="flex flex-col gap-3">
                      {opt.resources.map((res, rIdx) => (
                        <a
                          key={rIdx}
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="p-3.5 rounded-xl bg-[#0b0e15] border border-white/10 hover:border-[#d9ff58]/50 hover:bg-[#151c2a] transition-all flex items-center justify-between group gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center flex-none">
                              <YoutubeIcon size={18}/>
                            </div>
                            <div className="min-w-0">
                              <b className="text-xs text-white group-hover:text-[#d9ff58] transition-colors block truncate">
                                {res.channel}
                              </b>
                              <span className="text-[11px] text-slate-400 truncate block">
                                {res.title}
                              </span>
                            </div>
                          </div>
                          <Icons.ExternalLink size={14} className="text-slate-400 group-hover:text-[#d9ff58] transition-colors flex-none"/>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : m.resources && m.resources.length > 0 ? (
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-2 text-white">Recommended Video Resources & Tutorials</h2>
            <p className="lead mb-6">Top-rated tutorials to master {m.title}:</p>

            <div className="grid grid-cols-1 gap-3.5">
              {m.resources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 sm:p-4 rounded-xl bg-[#121722] border border-white/10 hover:border-[#d9ff58]/50 hover:bg-[#151c2a] transition-all flex items-center justify-between group gap-3"
                >
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center flex-none">
                      <YoutubeIcon size={20}/>
                    </div>
                    <div className="min-w-0">
                      <b className="text-xs sm:text-sm text-white group-hover:text-[#d9ff58] transition-colors block truncate">
                        {res.channel}
                      </b>
                      <span className="text-[11.5px] sm:text-xs text-slate-400 block mt-0.5 line-clamp-1">
                        {res.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-[#d9ff58] flex-none">
                    <span className="hidden sm:inline">Watch Tutorial</span>
                    <Icons.ExternalLink size={15}/>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#121722] border border-white/10 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-[#d9ff58]/10 text-[#d9ff58] flex items-center justify-center mx-auto mb-4">
              <Icons.Sparkles size={24}/>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Curated Resources Coming Soon</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Our GDGC domain leads are currently curating the absolute best free video courses, hands-on projects, and official documentation for <b>{m.title}</b>.
            </p>
            <div className="p-4 rounded-xl bg-[#0b0e15] border border-white/5 text-left">
              <span className="text-[11px] font-mono text-[#d9ff58] font-bold uppercase tracking-wider block mb-2">Stage Core Focus:</span>
              <p className="text-xs text-slate-300 leading-relaxed m-0">{m.summary}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function Denied(){
  return (
    <main className="denied">
      <Brand/>
      <div>
        <div className="auth-icon"><Icons.LockKeyhole/></div>
        <span className="eyebrow">GDGC PRIVATE VAULT</span>
        <h1>Access denied.</h1>
        <p>Your account is authenticated, but it doesn’t currently have an active invitation to GDGC Khazana.</p>
        <Link className="button primary" to="/">Return home <Icons.ArrowRight size={16}/></Link>
      </div>
    </main>
  );
}

function Winners(){
  const [winners,setWinners]=useState(cache.winners||[]);
  const [search,setSearch]=useState('');
  const [form,setForm]=useState({email:'',active:true});
  const [open,setOpen]=useState(false);
  const [notice,setNotice]=useState('');
  const [busy,setBusy]=useState(false);

  const load=()=>getDocs(query(collection(db,'winners'),orderBy('createdAt','desc'))).then(s=>{
    const data=s.docs.map(d=>({id:d.id,...d.data()}));
    cache.winners=data;
    setWinners(data);
  }).catch((e)=>{setNotice('Could not load winners. Check console.')});

  useEffect(()=>{load()},[]);

  async function save(e){
    e.preventDefault();
    setBusy(true);
    const email=form.email.trim().toLowerCase();
    try{
      // 1. Primary ground truth: Save winner record to Firestore
      await setDoc(doc(db,'winners',email),{
        email,
        active: form.active,
        createdAt: serverTimestamp()
      });

      // 2. Best-effort background registration in Firebase Auth
      try {
        const internalPass = getWinnerSecret(email);
        const appName='SecApp'+Date.now();
        const secondaryApp=initializeApp(config,appName);
        const secondaryAuth=getAuth(secondaryApp);
        try {
          await createUserWithEmailAndPassword(secondaryAuth,email,internalPass);
        } catch (authErr) {
          // If already exists or anything, that's completely normal
        }
        await secondaryAuth.signOut();
      } catch (secErr) {
        console.warn('Secondary auth note:', secErr);
      }

      setOpen(false);
      setForm({email:'',active:true});
      setNotice(`Winner ${email} added successfully! They can now log in using only their email.`);
      load();
    }catch(err){
      setNotice('Error: ' + (err.message || 'The winner could not be added.'));
      console.error(err);
    }finally{
      setBusy(false);
    }
  }

  async function toggle(w){
    await updateDoc(doc(db,'winners',w.id),{active:!w.active});
    load();
  }

  async function remove(w){
    if(window.confirm(`Remove access for ${w.email}?`)){
      await deleteDoc(doc(db,'winners',w.id));
      setNotice('Winner removed.');
      load();
    }
  }

  const visible=winners.filter(w=>w.email?.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <Header eyebrow="GDGC COMMUNITY MANAGEMENT" title="GDGC Khazana Cohort">
        <button className="button primary w-full sm:w-auto" onClick={()=>setOpen(true)}>
          <Icons.UserPlus size={16}/>Add winner
        </button>
      </Header>

      {notice && <div className="notice mb-6">{notice}</div>}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-80">
          <Icons.Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/>
          <input
            className="bg-[#121722] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm w-full focus:border-[#d9ff58]/50 outline-none transition-colors text-white"
            placeholder="Search accounts"
            value={search}
            onChange={e=>setSearch(e.target.value)}
          />
        </div>
        <span className="text-slate-400 text-xs sm:text-sm font-mono self-end sm:self-auto">
          {winners.length} total
        </span>
      </div>

      <section className="bg-[#121722] border border-white/10 rounded-2xl p-4 sm:p-6 flex flex-col gap-3">
        {/* Desktop Table Header */}
        <div className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 md:gap-5 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 hidden md:grid">
          <div className="w-10"></div>
          <div>Account</div>
          <div className="w-20 text-center">Status</div>
          <div className="w-24 text-right">Actions</div>
        </div>

        {/* Winner Rows */}
        {visible.map(w => (
          <div
            key={w.id}
            className="flex flex-col md:grid md:grid-cols-[auto_1fr_auto_auto] md:items-center gap-3 md:gap-5 p-3.5 sm:p-4 rounded-xl hover:bg-white/5 transition-colors border border-white/5 bg-[#171d2b]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#d9ff58]/10 text-[#d9ff58] font-bold flex items-center justify-center uppercase flex-none">
                {w.email?.[0] || 'W'}
              </div>
              <div className="min-w-0 flex-1">
                <b className="block text-sm sm:text-base truncate text-white">{w.email}</b>
              </div>
            </div>

            {/* Mobile & Desktop Status and Actions */}
            <div className="flex items-center justify-between md:contents pt-2 md:pt-0 border-t border-white/5 md:border-none">
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-mono text-center w-20 ${
                  w.active ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                }`}
              >
                {w.active ? 'Active' : 'Inactive'}
              </span>
              <div className="flex items-center justify-end gap-2 w-24">
                <button
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-[#d9ff58]/20 text-slate-400 hover:text-[#d9ff58] transition-colors"
                  title="Toggle access"
                  onClick={() => toggle(w)}
                >
                  {w.active ? <Icons.UserX size={16}/> : <Icons.UserCheck size={16}/>}
                </button>
                <button
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 transition-colors"
                  title="Delete account"
                  onClick={() => remove(w)}
                >
                  <Icons.Trash2 size={16}/>
                </button>
              </div>
            </div>
          </div>
        ))}

        {!visible.length && <p className="text-slate-500 text-sm p-4 text-center">No matching winners.</p>}
      </section>

      {/* Add Winner Modal: Email only, no password */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-overlay"
            initial={{opacity:0}}
            animate={{opacity:1}}
            exit={{opacity:0}}
            onClick={(e)=>{if(e.target===e.currentTarget) setOpen(false)}}
          >
            <motion.form
              className="modal-dialog"
              onSubmit={save}
              initial={{scale:0.95, y:12}}
              animate={{scale:1, y:0}}
              exit={{scale:0.95, y:12}}
            >
              <button
                type="button"
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-1"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
              >
                <Icons.X size={18}/>
              </button>
              <span className="text-[#d9ff58] text-[10.5px] tracking-[1.5px] font-mono flex items-center gap-2 mb-2">
                <Icons.Sparkles size={13}/> NEW ACCOUNT
              </span>
              <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Add winner access</h2>
              <p className="text-xs text-slate-400 mb-5">
                Enter the winner's email. No password needed — the winner will log in directly using this email.
              </p>
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-xs font-semibold text-slate-300">
                  Email address
                  <input
                    type="email"
                    className="bg-[#080a0f] border border-white/10 rounded-lg p-3 outline-none focus:border-[#d9ff58]/50 text-sm font-normal text-white"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    placeholder="winner@student.edu"
                    autoComplete="email"
                    required
                    autoFocus
                  />
                </label>
                <label className="flex items-center gap-3 text-sm text-slate-300 cursor-pointer mt-1">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[#d9ff58]"
                    checked={form.active}
                    onChange={e => setForm({...form, active: e.target.checked})}
                  />
                  Activate access immediately
                </label>
                <button
                  className="mt-3 bg-[#d9ff58] text-[#0a0c11] font-bold py-3 px-4 rounded-xl flex justify-center items-center gap-2 hover:bg-[#efffae] transition-colors"
                  disabled={busy}
                >
                  {busy ? 'Adding...' : 'Add winner'} <Icons.ArrowRight size={16}/>
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function App(){
  return (
    <Provider>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/admin/login" element={<Login admin/>}/>
        <Route path="/denied" element={<Denied/>}/>
        <Route element={<Protected kind="winner"><Shell><Outlet/></Shell></Protected>}>
          <Route path="/roadmap" element={<Navigate to="/roadmap/web-dev" replace/>}/>
          <Route path="/roadmap/:trackId" element={<Roadmap/>}/>
          <Route path="/roadmap/:trackId/:id" element={<Module/>}/>
        </Route>
        <Route element={<Protected kind="admin"><Shell admin><Outlet/></Shell></Protected>}>
          <Route path="/admin/winners" element={<Winners/>}/>
        </Route>
        <Route path="/admin" element={<Navigate to="/admin/winners" replace/>}/>
        <Route path="*" element={<Navigate to="/"/>}/>
      </Routes>
    </Provider>
  );
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </ErrorBoundary>
);

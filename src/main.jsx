import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate, useParams, Outlet } from 'react-router-dom'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, getAuth } from 'firebase/auth'
import { initializeApp } from 'firebase/app'
import { collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import * as Icons from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { auth, db, config } from './firebase'
import { staticRoadmap } from './roadmapData'
import './styles.css'

const AppContext = createContext(null)
const useApp = () => useContext(AppContext)
const icon = (name, props={}) => { const C = Icons[name] || Icons.Circle; return <C {...props}/> }
const cache = { winners: null };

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
          <button onClick={()=>window.location.assign('/roadmap')} style={{padding:'10px 18px',background:'#d9ff58',color:'#090b12',border:'none',borderRadius:8,fontWeight:700,cursor:'pointer'}}>
            Return to Roadmap
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Provider({children}) {
  const [user,setUser]=useState(null), [profile,setProfile]=useState(null), [loading,setLoading]=useState(true)
  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async u=>{ 
      if(!u){setUser(null);setProfile(null);setLoading(false);return} 
      try { 
        const claims=(await u.getIdTokenResult(true)).claims; 
        const winner=await getDoc(doc(db,'winners',u.email.toLowerCase())); 
        setProfile({uid:u.uid,email:u.email,name:winner.data()?.name||u.displayName||(claims.admin?'Admin':'Winner'),active:winner.data()?.active===true,admin:claims.admin===true}); 
      } catch(e) {
        console.error("Provider Error:", e); 
        setProfile({uid:u.uid,email:u.email,name:'Member',active:false,admin:false})
      } 
      setUser(u);
      setLoading(false) 
    });
    return unsub;
  },[])
  return <AppContext.Provider value={{user,profile,loading}}>{children}</AppContext.Provider>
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

      <section className="hero">
        <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} className="eyebrow">
          <Icons.Sparkles size={14}/> GDGC EXCLUSIVE CURRICULUM
        </motion.div>
        <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.08}}>
          GDGC Khazana.<br/><em>Your Web Dev Treasure.</em>
        </motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.18}}>
          An exclusive full stack development treasure chest for Google Developer Groups on Campus members and winners — built to take you from first tag to first offer.
        </motion.p>
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.25}} className="hero-actions">
          <Link to="/login" className="button primary">
            Access your roadmap <Icons.ArrowUpRight size={17}/>
          </Link>
          <a href="#how" className="button soft">How it works</a>
        </motion.div>
      </section>

      <section className="locked-preview">
        <div className="preview-top">
          <span><Icons.LockKeyhole size={14}/> ROADMAP PREVIEW</span>
          <span className="live-dot">GDGC COHORT ONLY</span>
        </div>
        <div className="path-preview-wrapper">
          <div className="path-preview">
            {['HTML','CSS','JavaScript','Git & GitHub','React','Backend'].map((x,i)=>(
              <React.Fragment key={x}>
                <div className={'preview-node n'+i}>
                  {i>3?<Icons.Lock size={14}/>:<Icons.Check size={14}/>}
                  <b>{x}</b>
                </div>
                {i<5&&<div className="path-line"/>}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="preview-blur">
          <Icons.Lock size={20}/>
          <b>Your next level is protected</b>
          <span>Win GDGC challenges to unlock the full treasure roadmap.</span>
        </div>
      </section>

      <section id="how" className="how">
        <div>
          <span className="eyebrow">HOW ACCESS WORKS</span>
          <h2>Built for GDGC community developers.</h2>
        </div>
        <div className="steps">
          {[
            ['01','Compete & Build','Participate in GDGC hackathons, workshops, and coding challenges.'],
            ['02','Get Selected','Winners receive exclusive private credentials to the platform.'],
            ['03','Explore Khazana','Learn with a focused, production-grade roadmap and curated resources.']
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
  const {user, profile}=useApp(); 
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false); 

  useEffect(()=>{
    if(user&&profile){
      nav(profile.admin?'/admin/winners':'/roadmap');
    }
  },[user,profile,nav]); 

  async function submit(e){
    e.preventDefault();
    setBusy(true);
    setError('');
    try{
      await signInWithEmailAndPassword(auth,email.trim().toLowerCase(),password); 
      const token=await auth.currentUser.getIdTokenResult(true); 
      if(admin&&!token.claims.admin){
        await signOut(auth);
        throw Error('This account does not have administrator access.');
      } 
    }catch(err){
      setError(err.message || 'Access could not be confirmed. Please try again.');
      setBusy(false);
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
        <p>{admin?'Sign in with your authorized administrator account.':'Use the credentials attached to your GDGC winning invitation.'}</p>
        <form onSubmit={submit}>
          <label>
            Email
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/>
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required/>
          </label>
          {error&&<div className="form-error"><Icons.CircleAlert size={16}/>{error}</div>}
          <button className="button primary full" disabled={busy}>
            {busy?'Verifying…':admin?'Enter admin space':'Unlock GDGC Khazana'} <Icons.ArrowRight size={16}/>
          </button>
        </form>
        <small>Authentication does not grant access on its own. Your GDGC invitation is verified securely.</small>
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
  const {profile}=useApp();
  const nav=useNavigate();
  const location=useLocation();
  const [drawerOpen, setDrawerOpen]=useState(false);
  const links=admin?[['/admin/winners','Users','Winners']]:[['/roadmap','Map','Learning path']];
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

      {/* Sidebar (drawer on mobile/tablet, left rail on desktop) */}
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

        <div className="side-label">{admin?'ADMIN SPACE':'GDGC KHAZANA'}</div>

        {links.map(([to,i,l])=>(
          <Link
            key={to}
            to={to}
            className={`side-link ${location.pathname.startsWith(to)?'active':''}`}
            onClick={()=>setDrawerOpen(false)}
          >
            {icon(i,{size:18})}
            {l}
          </Link>
        ))}

        <button
          className="logout"
          onClick={()=>{
            cache.winners=null;
            setDrawerOpen(false);
            signOut(auth).then(()=>nav('/'));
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
  return (
    <>
      <Header eyebrow="GDGC CURRICULUM" title="Web Development Roadmap">
        <div className="status-pill"><Icons.ShieldCheck size={15}/>GDGC Verified Access</div>
      </Header>

      <section className="mb-8 p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-[#141b27] via-[#101521] to-[#121c17] border border-white/10">
        <div className="max-w-3xl">
          <span className="text-[#d9ff58] font-mono text-xs tracking-wider uppercase font-semibold flex items-center gap-2 mb-2">
            <Icons.Sparkles size={14}/> GDGC Khazana Curriculum
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
            Frontend to Backend Mastery
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
            A focused learning path curated with the best free video courses. Master HTML, CSS, JavaScript, Git & GitHub, React, and choose your Backend specialization: Node.js or Java FullStack.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5"><Icons.Layers size={14} className="text-[#d9ff58]"/> 6 Focused Stages</span>
            <span className="flex items-center gap-1.5"><Icons.Server size={14} className="text-[#d9ff58]"/> 2 Backend Options</span>
            <span className="flex items-center gap-1.5"><Icons.Tv size={14} className="text-[#d9ff58]"/> Curated Tutorials</span>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <span className="text-[11px] font-mono text-[#d9ff58] tracking-widest uppercase">CURRICULUM MODULES</span>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">Roadmap Stages</h2>
        </div>
        <span className="text-slate-400 text-xs font-mono">{staticRoadmap.length} Stages</span>
      </div>

      <div className="timeline">
        {staticRoadmap.map((m) => (
          <Link to={`/roadmap/${m.id}`} key={m.id} className="module-card available">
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
                ) : (
                  <span><Icons.Tv size={15}/>{m.resources?.length || 0} Curated YouTube Tutorials</span>
                )}
              </div>
            </div>
            <div className="module-footer">
              <div className="module-meta sm:hidden">
                {m.isBackend ? (
                  <span><Icons.Server size={14}/>2 Tracks</span>
                ) : (
                  <span><Icons.Tv size={14}/>{m.resources?.length || 0} Tutorials</span>
                )}
              </div>
              <div className="module-action">
                View resources <Icons.ArrowRight size={16}/>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function Module(){
  const { id } = useParams();
  const m = staticRoadmap.find(x => x.id === id) || staticRoadmap[0];

  return (
    <>
      <Link className="crumb" to="/roadmap">
        <Icons.ArrowLeft size={15}/> Back to Roadmap
      </Link>

      <section className="module-hero">
        <div className={'module-icon large ' + m.tone}>
          {icon(m.icon, {size: 26})}
        </div>
        <span className="eyebrow">
          STAGE {String(m.order).padStart(2,'0')} · {m.subtitle}
        </span>
        <h1>{m.title}</h1>
        <p>{m.summary}</p>
        <div className="module-stat">
          {m.isBackend ? (
            <span><Icons.Server size={15}/> Choose Node.js or Java FullStack</span>
          ) : (
            <span><Icons.Tv size={15}/> {m.resources?.length || 0} Recommended Courses</span>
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
        ) : (
          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-2 text-white">Recommended Video Resources & Tutorials</h2>
            <p className="lead mb-6">Top-rated tutorials to master {m.title}:</p>

            <div className="grid grid-cols-1 gap-3.5">
              {m.resources?.map((res, i) => (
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
  const [form,setForm]=useState({email:'',password:'',active:true});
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
      const appName='SecApp'+Date.now();
      const secondaryApp=initializeApp(config,appName);
      const secondaryAuth=getAuth(secondaryApp);
      await createUserWithEmailAndPassword(secondaryAuth,email,form.password);
      await secondaryAuth.signOut();
      await setDoc(doc(db,'winners',email),{email,active:form.active,createdAt:serverTimestamp()});
      setOpen(false);
      setForm({email:'',password:'',active:true});
      setNotice('Winner account created successfully. They can now log in.');
      load();
    }catch(err){
      setNotice(err.code==='auth/email-already-in-use'?'Email already exists.':'The account could not be created.');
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
    if(window.confirm('Remove this winner\'s access?')){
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

      {/* Add Winner Modal */}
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
              <h2 className="text-xl sm:text-2xl font-bold mb-5 text-white">Create winner access</h2>
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-xs font-semibold text-slate-300">
                  Email address
                  <input
                    type="email"
                    className="bg-[#080a0f] border border-white/10 rounded-lg p-3 outline-none focus:border-[#d9ff58]/50 text-sm font-normal text-white"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label className="flex flex-col gap-2 text-xs font-semibold text-slate-300">
                  Temporary password
                  <input
                    type="password"
                    minLength={6}
                    className="bg-[#080a0f] border border-white/10 rounded-lg p-3 outline-none focus:border-[#d9ff58]/50 text-sm font-normal text-white"
                    value={form.password}
                    onChange={e => setForm({...form, password: e.target.value})}
                    placeholder="At least 6 characters"
                    required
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
                  {busy ? 'Creating...' : 'Create account'} <Icons.ArrowRight size={16}/>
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
          <Route path="/roadmap" element={<Roadmap/>}/>
          <Route path="/roadmap/:id" element={<Module/>}/>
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

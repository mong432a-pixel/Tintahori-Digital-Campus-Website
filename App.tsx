import { useEffect, useState } from 'react'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth'
import { auth, firebaseConfigured, db } from './lib/firebase'
import { getPublishedNotices, Notice } from './lib/data'
import { BookOpen, Menu, X, GraduationCap, Bell, Users, Phone, MapPin, ShieldCheck, LogIn, LogOut } from 'lucide-react'

type Page = 'home' | 'about' | 'notices' | 'admission' | 'teachers' | 'results' | 'gallery' | 'admin'
const nav: {id: Page; label: string}[] = [
  {id:'home',label:'হোম'}, {id:'about',label:'আমাদের সম্পর্কে'}, {id:'notices',label:'নোটিশ'},
  {id:'admission',label:'ভর্তি তথ্য'}, {id:'teachers',label:'শিক্ষকমণ্ডলী'}, {id:'results',label:'ফলাফল'}, {id:'gallery',label:'গ্যালারি'}
]

export default function App() {
  const [page,setPage] = useState<Page>('home')
  const [mobileOpen,setMobileOpen] = useState(false)
  const [notices,setNotices] = useState<Notice[]>([])
  const [noticeError,setNoticeError] = useState('')
  const [user,setUser] = useState<User|null>(null)
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [loginError,setLoginError] = useState('')
  const [busy,setBusy] = useState(false)

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, setUser)
  }, [])
  useEffect(() => {
    if (!db) return
    getPublishedNotices().then(setNotices).catch(() => setNoticeError('নোটিশ লোড করা যাচ্ছে না। Firebase-এর Firestore Rules ও সংযোগ পরীক্ষা করুন।'))
  }, [])

  const go = (id: Page) => { setPage(id); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'}) }
  async function login(e: React.FormEvent) {
    e.preventDefault(); if (!auth) return
    setBusy(true); setLoginError('')
    try { await signInWithEmailAndPassword(auth,email.trim(),password) }
    catch (err) { setLoginError('লগইন সফল হয়নি। Firebase Authentication চালু আছে কি না এবং অ্যাকাউন্টটি বৈধ কি না যাচাই করুন।') }
    finally { setBusy(false) }
  }

  return <div className="app-shell">
    <div className="topline"><div className="container topline-inner"><span>শিক্ষাই প্রগতি</span><span>স্থাপিত: ২০০৫ ইং</span></div></div>
    <header className="header"><div className="container header-inner">
      <button className="brand" onClick={()=>go('home')} aria-label="হোম"><div className="logo"><GraduationCap size={29}/></div><div><strong>তিনটহরী আইডিয়াল স্কুল</strong><small>TINTAHORI IDEAL SCHOOL</small></div></button>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="মেনু">{mobileOpen?<X/>:<Menu/>}</button>
      <nav className={mobileOpen?'nav open':'nav'}>{nav.map(n=><button key={n.id} className={page===n.id?'active':''} onClick={()=>go(n.id)}>{n.label}</button>)}<button className="admin-nav" onClick={()=>go('admin')}><ShieldCheck size={16}/> অ্যাডমিন</button></nav>
    </div></header>
    <main>
      {page==='home' && <><section className="hero"><div className="hero-overlay"></div><div className="container hero-content"><span className="eyebrow">WELCOME TO OUR DIGITAL CAMPUS</span><h1>জ্ঞান, শৃঙ্খলা ও মানবিকতায়<br/><em>আগামীর পথচলা</em></h1><p>তিনটহরী আইডিয়াল স্কুলে আপনাকে স্বাগতম।</p><div className="hero-actions"><button className="btn primary" onClick={()=>go('admission')}>ভর্তি তথ্য দেখুন</button><button className="btn light" onClick={()=>go('about')}>স্কুল সম্পর্কে জানুন</button></div></div></section>
        <section className="quick container"><div><BookOpen/><b>মানসম্মত শিক্ষা</b><span>শিক্ষার্থীবান্ধব পাঠদান</span></div><div><Users/><b>অভিজ্ঞ শিক্ষক</b><span>যত্নশীল শিক্ষা পরিবেশ</span></div><div><Bell/><b>সর্বশেষ নোটিশ</b><span>গুরুত্বপূর্ণ ঘোষণা</span></div></section>
        <section className="section container"><SectionTitle tag="LATEST UPDATES" title="সর্বশেষ নোটিশ" desc="বিদ্যালয়ের সাম্প্রতিক ঘোষণা ও তথ্য"/><NoticeList notices={notices.slice(0,3)} error={noticeError}/><div className="center"><button className="btn outline" onClick={()=>go('notices')}>সব নোটিশ দেখুন</button></div></section>
        <section className="callout"><div className="container callout-inner"><div><span className="eyebrow">TINTAHORI IDEAL SCHOOL</span><h2>শিক্ষাই প্রগতি</h2><p>শিক্ষার আলোয় আলোকিত হোক প্রতিটি শিক্ষার্থীর আগামী।</p></div><button className="btn light" onClick={()=>go('admission')}>ভর্তি সংক্রান্ত তথ্য</button></div></section></>}
      {page==='about' && <PageIntro title="আমাদের সম্পর্কে" subtitle="তিনটহরী আইডিয়াল স্কুল" body="একটি সুন্দর, নিরাপদ ও শিক্ষার্থীবান্ধব পরিবেশে মানসম্মত শিক্ষা কার্যক্রম পরিচালনাই আমাদের লক্ষ্য। বিদ্যালয়ের ইতিহাস, লক্ষ্য, আদর্শ ও একাডেমিক তথ্য এখানে সংযুক্ত করা হবে।"/>}
      {page==='notices' && <section className="section container"><SectionTitle tag="NOTICE BOARD" title="নোটিশ বোর্ড" desc="প্রকাশিত সকল নোটিশ"/><NoticeList notices={notices} error={noticeError}/></section>}
      {page==='admission' && <PageIntro title="ভর্তি তথ্য" subtitle="২০২৭ শিক্ষাবর্ষে ভর্তি সংক্রান্ত তথ্য" body="নার্সারি থেকে নবম শ্রেণি পর্যন্ত ভর্তির তথ্য, প্রয়োজনীয় কাগজপত্র, আসনসংখ্যা ও আবেদন প্রক্রিয়া বিদ্যালয় কর্তৃপক্ষের ঘোষণার ভিত্তিতে এখানে প্রকাশ করা হবে। বিস্তারিত জানতে বিদ্যালয় অফিসে যোগাযোগ করুন।"/>}
      {page==='teachers' && <PageIntro title="শিক্ষকমণ্ডলী" subtitle="আমাদের শিক্ষক ও কর্মীবৃন্দ" body="শিক্ষক-কর্মচারীদের নাম, পদবি, ছবি ও পরিচিতি প্রশাসনিকভাবে যাচাই করে এখানে যুক্ত করা হবে।"/>}
      {page==='results' && <PageIntro title="পরীক্ষার ফলাফল" subtitle="একাডেমিক ফলাফল" body="প্রকাশিত ফলাফল দেখতে বিদ্যালয়ের নির্ধারিত পরীক্ষা, শ্রেণি ও রোল নম্বর ব্যবহার করে ফলাফল অনুসন্ধান সুবিধা পরবর্তী ধাপে যুক্ত করা হবে।"/>}
      {page==='gallery' && <PageIntro title="মিডিয়া গ্যালারি" subtitle="বিদ্যালয়ের স্মৃতি ও কার্যক্রম" body="বিদ্যালয়ের অনুমোদিত ছবি, ভিডিও ও অনুষ্ঠানভিত্তিক অ্যালবাম এখানে প্রকাশ করা হবে।"/>}
      {page==='admin' && <section className="section container admin-section"><SectionTitle tag="SECURE ACCESS" title="অ্যাডমিন লগইন" desc="অনুমোদিত প্রশাসনিক ব্যবহারকারীদের জন্য"/>{!firebaseConfigured?<div className="notice error">Firebase কনফিগারেশন এখনো দেওয়া হয়নি। .env.local ফাইলে Web App config যুক্ত করুন।</div>:user?<div className="admin-card"><h3>স্বাগতম</h3><p>{user.email}</p><p className="muted">এই প্রাথমিক সংস্করণে ড্যাশবোর্ড সংযোগের কাঠামো প্রস্তুত। বিদ্যমান অ্যাপের অনুমোদিত ভূমিকা ও ডেটা-নিয়ম যাচাই করে মডিউল যুক্ত করতে হবে।</p><button className="btn primary" onClick={()=>signOut(auth!)}><LogOut size={16}/> লগআউট</button></div>:<form className="login-card" onSubmit={login}><label>ইমেইল<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="admin@example.com"/></label><label>পাসওয়ার্ড<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="পাসওয়ার্ড"/></label>{loginError&&<p className="form-error">{loginError}</p>}<button className="btn primary full" disabled={busy}><LogIn size={16}/>{busy?'অপেক্ষা করুন...':'লগইন করুন'}</button><p className="muted tiny">দ্রষ্টব্য: বিদ্যমান Android অ্যাপের লগইন ব্যবস্থা যাচাই না করে এখানে নতুন Authentication provider চালু করবেন না।</p></form>}</section>}
    </main>
    <footer className="footer"><div className="container footer-grid"><div><div className="footer-brand"><GraduationCap/><strong>তিনটহরী আইডিয়াল স্কুল</strong></div><p>শিক্ষাই প্রগতি। জ্ঞান, শৃঙ্খলা ও মানবিকতার সমন্বয়ে শিক্ষার পরিবেশ।</p></div><div><h4>দ্রুত লিংক</h4>{nav.slice(1,5).map(n=><button key={n.id} onClick={()=>go(n.id)}>{n.label}</button>)}</div><div><h4>যোগাযোগ</h4><p><MapPin size={15}/> তিনটহরী, মানিকছড়ি, খাগড়াছড়ি</p><p><Phone size={15}/> বিদ্যালয় অফিস</p></div></div><div className="copyright">© {new Date().getFullYear()} Tintahori Ideal School. সর্বস্বত্ব সংরক্ষিত।</div></footer>
  </div>
}
function SectionTitle({tag,title,desc}:{tag:string,title:string,desc:string}){return <div className="section-title"><span>{tag}</span><h2>{title}</h2><p>{desc}</p></div>}
function NoticeList({notices,error}:{notices:Notice[],error:string}){if(error)return <div className="notice error">{error}</div>;if(!firebaseConfigured)return <div className="notice">নোটিশ দেখতে Firebase সংযোগ কনফিগার করতে হবে।</div>;if(!notices.length)return <div className="notice">এখনো কোনো প্রকাশিত নোটিশ পাওয়া যায়নি।</div>;return <div className="notice-list">{notices.map(n=><article className="notice-item" key={n.id}><div className="notice-date"><Bell size={18}/></div><div><span className="category">{n.category||'সাধারণ নোটিশ'}</span><h3>{n.titleBn||'শিরোনাম নেই'}</h3><p>{n.contentBn||''}</p></div></article>)}</div>}
function PageIntro({title,subtitle,body}:{title:string,subtitle:string,body:string}){return <section className="section container"><SectionTitle tag="TINTAHORI IDEAL SCHOOL" title={title} desc={subtitle}/><div className="intro-card"><h3>{subtitle}</h3><p>{body}</p></div></section>}

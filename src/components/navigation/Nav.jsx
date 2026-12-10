import {useEffect,useState} from 'react'
import {Link,useLocation,useNavigate} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
import {Search,User,Heart,ShoppingBag,Menu,X} from 'lucide-react'
import {useStore} from '../../context/Store'
import Img from '../common/Img'
import {IMG} from '../../data/images'
const MENUS={shop:[['Shop All','/shop'],["Women's Clothing",'/clothing'],['Jewelry','/jewelry'],['Accessories','/shop?cat=accessories'],['New Arrivals','/new']],
 jewelry:[['Necklaces','/jewelry?type=Necklaces'],['Earrings','/jewelry?type=Earrings'],['Bracelets','/jewelry?type=Bracelets'],['Rings','/jewelry?type=Rings']]}
const LINKS=[['Shop','/shop','shop'],['Clothing','/clothing'],['Jewelry','/jewelry','jewelry'],['Collections','/collections'],['Our Story','/story']]
export default function Nav(){
  const {pathname}=useLocation(),go=useNavigate(),{count,wish,setOpen}=useStore()
  const [y,setY]=useState(false),[menu,setMenu]=useState(null),[mob,setMob]=useState(false),[search,setSearch]=useState(false),[q,setQ]=useState('')
  useEffect(()=>{const f=()=>setY(window.scrollY>40);f();window.addEventListener('scroll',f);return()=>window.removeEventListener('scroll',f)},[])
  useEffect(()=>{setMenu(null);setMob(false);setSearch(false)},[pathname])
  const solid=y||pathname!=='/'||menu
  const icon='relative p-2 transition-opacity hover:opacity-60'
  return <>
  <header onMouseLeave={()=>setMenu(null)} className={`fixed inset-x-0 top-0 z-40 transition-colors duration-700 ${solid?'bg-ivory/95 text-ink backdrop-blur':'text-ivory'}`}>
    <div className="mx-auto grid h-20 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 lg:px-12">
      <nav aria-label="Primary" className="hidden gap-9 text-[11px] uppercase tracking-[.25em] lg:flex">
        {LINKS.map(([l,to,m])=><Link key={l} to={to} onMouseEnter={()=>setMenu(m||null)} className="transition-opacity hover:opacity-60">{l}</Link>)}</nav>
      <button className="justify-self-start p-2 lg:hidden" aria-label="Open menu" onClick={()=>setMob(true)}><Menu strokeWidth={1.4}/></button>
      <Link to="/" className="serif px-2 text-2xl tracking-[.4em] sm:text-3xl">ÉLORA</Link>
      <div className="flex items-center justify-self-end">
        <button className={icon} aria-label="Search" onClick={()=>setSearch(true)}><Search size={19} strokeWidth={1.4}/></button>
        <Link className={`${icon} hidden sm:block`} to="/contact" aria-label="Account"><User size={19} strokeWidth={1.4}/></Link>
        <Link className={icon} to="/wishlist" aria-label="Wishlist"><Heart size={19} strokeWidth={1.4}/>{wish.length>0&&<i className="absolute right-0 top-0 h-2 w-2 rounded-full bg-gold"/>}</Link>
        <button className={icon} aria-label={`Shopping bag, ${count} items`} onClick={()=>setOpen(true)}><ShoppingBag size={19} strokeWidth={1.4}/>
          {count>0&&<span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] text-ink">{count}</span>}</button>
      </div></div>
    <AnimatePresence>{menu&&<motion.div key={menu} initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.4}} className="hidden border-t border-ink/5 lg:block">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-12 py-10">
        <ul className="space-y-3">{MENUS[menu].map(([l,to])=><li key={l}><Link to={to} className="serif text-4xl transition-colors hover:text-gold">{l}</Link></li>)}</ul>
        <div className="w-56"><Img src={IMG.menu} label="MENU IMAGE" className="aspect-[4/5]"/></div></div></motion.div>}</AnimatePresence>
  </header>
  <AnimatePresence>{mob&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.5}} className="fixed inset-0 z-50 flex flex-col bg-ivory px-6 pb-10 pt-6 text-ink">
    <div className="flex justify-end"><button aria-label="Close menu" className="p-2" onClick={()=>setMob(false)}><X strokeWidth={1.4}/></button></div>
    <nav className="mt-6 flex flex-1 flex-col justify-center gap-5">{[['Home','/'],...LINKS.map(l=>l.slice(0,2)),['Wishlist','/wishlist'],['Contact','/contact']].map(([l,to],i)=>
      <motion.div key={l} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.1+i*.06,duration:.7}}><Link to={to} className="serif text-[2.6rem] leading-none">{l}</Link></motion.div>)}</nav>
    <p className="text-[11px] uppercase tracking-[.3em] text-warm">Instagram · Pinterest</p></motion.div>}</AnimatePresence>
  <AnimatePresence>{search&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onKeyDown={e=>e.key==='Escape'&&setSearch(false)} className="fixed inset-0 z-50 bg-ivory px-6 pt-8 text-ink lg:px-16">
    <div className="flex justify-end"><button aria-label="Close search" className="p-2" onClick={()=>setSearch(false)}><X strokeWidth={1.4}/></button></div>
    <form role="search" onSubmit={e=>{e.preventDefault();q.trim()&&go(`/search?q=${encodeURIComponent(q.trim())}`)}} className="mx-auto mt-[18vh] max-w-4xl">
      <label htmlFor="s" className="eyebrow">Search the collection</label>
      <input id="s" autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Dresses, earrings, coats…" className="serif mt-4 w-full bg-transparent pb-4 text-4xl outline-none placeholder:text-warm/60 sm:text-6xl"/></form></motion.div>}</AnimatePresence>
  </>
}

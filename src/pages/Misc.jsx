import {useState} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import Img from '../components/common/Img'
import Reveal from '../components/common/Reveal'
import CartLines from '../components/cart/CartLines'
import ProductCard from '../components/products/ProductCard'
import {IMG} from '../data/images'
import {products,money} from '../data/products'
import {useStore} from '../context/Store'
const Wrap=({title,children})=><div className="mx-auto max-w-[1600px] px-6 pb-32 pt-40 lg:px-14"><h1 className="serif mb-14 text-[clamp(3rem,8vw,6.5rem)] leading-none">{title}</h1>{children}</div>
const Grid=({list})=><div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">{list.map(p=><ProductCard key={p.id} p={p}/>)}</div>
export function Wishlist(){const {wish}=useStore(),l=products.filter(p=>wish.includes(p.id))
  return <Wrap title="Wishlist">{l.length?<Grid list={l}/>:<div><p className="serif text-3xl text-warm">Nothing saved yet.</p><Link to="/shop" className="btn mt-8">Discover the collection</Link></div>}</Wrap>}
export function Search(){const [sp]=useSearchParams(),q=(sp.get('q')||'').toLowerCase()
  const l=products.filter(p=>[p.name,p.cat,p.type,p.blurb].join(' ').toLowerCase().includes(q))
  return <Wrap title={`Results for “${sp.get('q')||''}”`}>{l.length?<Grid list={l}/>:<p className="serif text-3xl text-warm">No pieces found. Try “dress”, “gold” or “coat”.</p>}</Wrap>}
export function Bag(){const {lines,subtotal}=useStore()
  return <Wrap title="Shopping Bag"><div className="max-w-2xl"><CartLines/>{lines.length>0&&<div className="mt-10 flex items-center justify-between"><p className="serif text-3xl">{money(subtotal)}</p><Link to="/checkout" className="btn">Checkout</Link></div>}</div></Wrap>}
export function Collections(){
  const C=[['Quiet Tailoring','/clothing','COLLECTION IMAGE 1'],['The Evening Edit','/shop?type=Dresses','COLLECTION IMAGE 2'],['Gold Hours','/jewelry','COLLECTION IMAGE 3']]
  return <Wrap title="Collections"><div className="grid gap-5 md:grid-cols-3">{C.map(([n,to,l],i)=><Reveal key={n} d={i*.1}><Link to={to} className="group block"><Img src={`collections/collection-${i+1}.jpg`} label={l} className="aspect-[3/4]"/><p className="serif mt-4 text-3xl">{n}</p></Link></Reveal>)}</div></Wrap>}
export function Story(){return <div className="pb-32 pt-40"><div className="mx-auto max-w-[1600px] px-6 lg:px-14">
  <Reveal><p className="eyebrow">Our Story</p><h1 className="serif mt-5 max-w-5xl text-[clamp(3rem,8vw,7.5rem)] leading-[.95]">Dressing is the first act of self-expression.</h1></Reveal>
  <div className="mt-20 grid items-end gap-10 lg:grid-cols-12"><Reveal className="lg:col-span-7"><Img src={IMG.story} label="OUR STORY IMAGE" className="aspect-[4/5]"/></Reveal>
    <Reveal d={.1} className="lg:col-span-4 lg:col-start-9"><p className="leading-relaxed text-charcoal/80">ÉLORA began with a simple conviction: that luxury is quiet. Placeholder brand story — replace with your own words about founding, craft, atelier and the woman you design for.</p><Img src={IMG.story2} label="OUR STORY IMAGE 2" className="mt-10 aspect-[4/3]"/></Reveal></div></div></div>}
export function Contact(){const [ok,setOk]=useState(false)
  return <Wrap title="Contact"><div className="grid gap-12 lg:grid-cols-2"><div className="space-y-3 text-charcoal/80"><p className="serif text-3xl text-ink">hello@elora.example</p><p>Mon – Fri, 9am – 6pm</p><p className="text-xs text-warm">Account sign-in is not part of this frontend demo.</p></div>
    {ok?<p className="serif text-3xl">Thank you — we’ll be in touch.</p>:<form onSubmit={e=>{e.preventDefault();setOk(true)}} className="space-y-3"><input required name="n" placeholder="Name" aria-label="Name" className="fld"/><input required type="email" placeholder="Email" aria-label="Email" className="fld"/><textarea required rows={5} placeholder="Message" aria-label="Message" className="fld"/><button className="btn">Send</button></form>}</div></Wrap>}

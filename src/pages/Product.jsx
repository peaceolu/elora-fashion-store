import {useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {Heart,Minus,Plus} from 'lucide-react'
import Img from '../components/common/Img'
import ProductCard from '../components/products/ProductCard'
import {byId,products,money,SWATCH} from '../data/products'
import {useStore} from '../context/Store'
export default function Product(){
  const {id}=useParams(),p=byId[id],{add,wish,toggleWish}=useStore()
  const [i,setI]=useState(0),[size,setSize]=useState(null),[color,setColor]=useState(p?.colors[0]),[qty,setQty]=useState(1),[err,setErr]=useState(false)
  if(!p)return <div className="px-6 pb-32 pt-48 text-center"><p className="serif text-5xl">Piece not found</p><Link to="/shop" className="btn mt-8">Back to shop</Link></div>
  const on=wish.includes(p.id),rel=products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4)
  const submit=()=>{if(p.sizes.length&&!size)return setErr(true);add(p.id,{size,color,qty})}
  const D=({t,children})=><details className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-[.25em]">{t}<Plus size={14} className="transition group-open:rotate-45"/></summary><div className="mt-4 text-sm leading-relaxed text-charcoal/80">{children}</div></details>
  return <div className="mx-auto max-w-[1600px] px-6 pb-32 pt-32 lg:px-14">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="grid gap-3 lg:col-span-7 lg:grid-cols-[88px_1fr]">
        <div className="order-2 flex gap-3 lg:order-1 lg:flex-col">{p.images.map((s,n)=><button key={n} aria-label={`View image ${n+1}`} onClick={()=>setI(n)} className={`w-20 rounded-xl transition lg:w-full ${i===n?'ring-1 ring-ink':'opacity-70'}`}><Img src={s} label={`${n+1}`} className="aspect-[3/4]"/></button>)}</div>
        <Img key={i} src={p.images[i]} label="PRODUCT IMAGE" alt={p.name} lazy={false} className="order-1 aspect-[3/4] lg:order-2"/></div>
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">{p.type}</p><h1 className="serif mt-3 text-5xl leading-none lg:text-6xl">{p.name}</h1><p className="mt-5 text-xl">{money(p.price)}</p>
        <p className="mt-6 leading-relaxed text-charcoal/80">{p.blurb}</p>
        <p className="mt-8 text-[11px] uppercase tracking-[.25em]">Color — <span className="text-warm">{color}</span></p>
        <div className="mt-3 flex gap-3">{p.colors.map(c=><button key={c} aria-label={c} aria-pressed={color===c} onClick={()=>setColor(c)} className={`h-8 w-8 rounded-full ring-offset-2 ring-offset-ivory ${color===c?'ring-1 ring-ink':'ring-1 ring-ink/10'}`} style={{background:SWATCH[c]}}/>)}</div>
        {p.sizes.length>0&&<><p className="mt-8 text-[11px] uppercase tracking-[.25em]">Size</p><div className="mt-3 flex flex-wrap gap-2">{p.sizes.map(s=><button key={s} aria-pressed={size===s} onClick={()=>{setSize(s);setErr(false)}} className={`chip w-14 py-3 ${size===s?'chip-on':''}`}>{s}</button>)}</div>
          {err&&<p role="alert" className="mt-3 text-xs text-[#9a4a3a]">Please select a size.</p>}</>}
        <div className="mt-8 flex gap-3"><div className="flex items-center gap-4 rounded-xl bg-cream px-4">
          <button aria-label="Decrease quantity" onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><span className="w-4 text-center text-sm">{qty}</span><button aria-label="Increase quantity" onClick={()=>setQty(qty+1)}><Plus size={14}/></button></div>
          <button onClick={submit} className="btn flex-1">Add to Bag</button>
          <button onClick={()=>toggleWish(p.id)} aria-pressed={on} aria-label="Toggle wishlist" className="grid w-14 place-items-center rounded-xl bg-cream"><Heart size={18} strokeWidth={1.5} fill={on?'#B49A70':'none'} stroke={on?'#B49A70':'currentColor'}/></button></div>
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {p.sizes.length>0&&<D t="Size Guide"><table className="w-full text-left"><thead><tr><th>Size</th><th>Bust (cm)</th><th>Waist (cm)</th></tr></thead><tbody>{[['XS',80,62],['S',84,66],['M',88,70],['L',94,76],['XL',100,82]].map(r=><tr key={r[0]}>{r.map((c,k)=><td key={k} className="py-1">{c}</td>)}</tr>)}</tbody></table></D>}
          <D t="Product Details">{p.blurb} Designed in-house and produced in small runs. Sample product copy — replace with your own.</D>
          <D t="Materials & Care">{p.cat==='jewelry'?'18k gold vermeil over sterling silver. Store separately in the pouch provided; avoid contact with perfume and water.':'Premium natural fibres. Dry clean or hand wash cold; press on a low setting.'}</D>
          <D t="Shipping & Returns">Complimentary shipping on orders over $500. Returns and exchanges accepted within 14 days in original condition.</D></div></div></div>
    <section className="mt-28"><h2 className="serif mb-10 text-4xl">You May Also Love</h2><div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">{rel.map(x=><ProductCard key={x.id} p={x}/>)}</div></section>
  </div>
}

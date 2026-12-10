import {useMemo,useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import {SlidersHorizontal} from 'lucide-react'
import ProductCard from '../components/products/ProductCard'
import {products} from '../data/products'
const RANGES={'Under $300':[0,300],'$300 – $800':[300,800],'$800 +':[800,1e9]}
const SIZES=['XS','S','M','L','XL'],COLORS=[...new Set(products.flatMap(p=>p.colors))]
export default function Shop({cat,onlyNew,title,desc}){
  const [sp]=useSearchParams(),c=cat||sp.get('cat'),type=sp.get('type')
  const [open,setOpen]=useState(false),[price,setPrice]=useState(null),[sizes,setSizes]=useState([]),[colors,setColors]=useState([]),[sort,setSort]=useState('featured')
  const tog=(a,set,v)=>set(a.includes(v)?a.filter(x=>x!==v):[...a,v])
  const list=useMemo(()=>{
    let l=products.filter(p=>(!c||p.cat===c)&&(!type||p.type===type)&&(!onlyNew||p.isNew)&&(!price||(p.price>=RANGES[price][0]&&p.price<RANGES[price][1]))&&(!sizes.length||p.sizes.some(s=>sizes.includes(s)))&&(!colors.length||p.colors.some(x=>colors.includes(x))))
    if(sort==='low')l=[...l].sort((a,b)=>a.price-b.price);if(sort==='high')l=[...l].sort((a,b)=>b.price-a.price);return l},[c,type,onlyNew,price,sizes,colors,sort])
  const Group=({h,children})=><div><p className="eyebrow mb-3">{h}</p><div className="flex flex-wrap gap-2">{children}</div></div>
  const Chip=({on,f,children})=><button aria-pressed={on} onClick={f} className={`chip ${on?'chip-on':''}`}>{children}</button>
  return <div className="mx-auto max-w-[1600px] px-6 pb-32 pt-40 lg:px-14">
    <header className="mb-14 max-w-2xl"><h1 className="serif text-[clamp(3rem,8vw,6.5rem)] leading-none">{type||title}</h1><p className="mt-5 text-charcoal/80">{desc}</p></header>
    <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
      <button onClick={()=>setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 text-[11px] uppercase tracking-[.25em]"><SlidersHorizontal size={15} strokeWidth={1.5}/>Filters</button>
      <div className="flex items-center gap-6 text-xs"><span className="text-warm">{list.length} {list.length===1?'piece':'pieces'}</span>
        <label className="sr-only" htmlFor="sort">Sort</label><select id="sort" value={sort} onChange={e=>setSort(e.target.value)} className="rounded-xl bg-cream px-4 py-2.5 outline-none"><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></div></div>
    {open&&<div className="mb-12 grid gap-8 rounded-[18px] bg-cream/60 p-6 sm:grid-cols-3">
      <Group h="Price">{Object.keys(RANGES).map(r=><Chip key={r} on={price===r} f={()=>setPrice(price===r?null:r)}>{r}</Chip>)}</Group>
      <Group h="Size">{SIZES.map(s=><Chip key={s} on={sizes.includes(s)} f={()=>tog(sizes,setSizes,s)}>{s}</Chip>)}</Group>
      <Group h="Color">{COLORS.map(s=><Chip key={s} on={colors.includes(s)} f={()=>tog(colors,setColors,s)}>{s}</Chip>)}</Group></div>}
    {list.length?<div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">{list.map(p=><ProductCard key={p.id} p={p}/>)}</div>:<p className="serif py-20 text-center text-3xl text-warm">No pieces match your filters.</p>}
  </div>
}

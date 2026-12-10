import {Link} from 'react-router-dom'
import {Heart} from 'lucide-react'
import Img from '../common/Img'
import {SWATCH,money} from '../../data/products'
import {useStore} from '../../context/Store'
export default function ProductCard({p}){
  const {wish,toggleWish,add}=useStore(),on=wish.includes(p.id)
  return <article className="group">
    <div className="relative">
      <Link to={`/product/${p.id}`} aria-label={p.name} className="relative block aspect-[3/4]">
        <Img src={p.images[0]} label="PRODUCT IMAGE" alt={p.name} className="absolute inset-0"/>
        <Img src={p.images[1]} label="PRODUCT IMAGE 2" alt={`${p.name} alternate view`} className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"/>
      </Link>
      <button onClick={()=>toggleWish(p.id)} aria-pressed={on} aria-label={on?'Remove from wishlist':'Add to wishlist'} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ivory/80 backdrop-blur"><Heart size={17} strokeWidth={1.5} fill={on?'#B49A70':'none'} stroke={on?'#B49A70':'currentColor'}/></button>
      <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-lg:opacity-100 max-lg:translate-y-0">
        {p.sizes.length?<Link to={`/product/${p.id}`} className="btn-light w-full !py-3 !text-[10px]">Quick View</Link>
        :<button onClick={()=>add(p.id,{color:p.colors[0]})} className="btn-light w-full !py-3 !text-[10px]">Quick Add</button>}
      </div>
    </div>
    <div className="mt-4 flex items-start justify-between gap-3">
      <div><h3 className="serif text-xl leading-tight">{p.name}</h3>
        <div className="mt-2 flex gap-1.5">{p.colors.map(c=><span key={c} title={c} className="h-3 w-3 rounded-full ring-1 ring-ink/15" style={{background:SWATCH[c]}}/>)}</div></div>
      <p className="text-sm">{money(p.price)}</p>
    </div>
  </article>
}

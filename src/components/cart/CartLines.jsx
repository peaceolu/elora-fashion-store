import {Link} from 'react-router-dom'
import {Minus,Plus} from 'lucide-react'
import Img from '../common/Img'
import {money} from '../../data/products'
import {useStore} from '../../context/Store'
export default function CartLines({onNavigate}){
  const {lines,setQty}=useStore()
  if(!lines.length)return <p className="serif py-10 text-2xl text-warm">Your bag is empty.</p>
  return <ul className="space-y-6">{lines.map(l=><li key={l.k} className="flex gap-4">
    <Link onClick={onNavigate} to={`/product/${l.id}`} className="w-24 shrink-0"><Img src={l.p.images[0]} label="PRODUCT" alt={l.p.name} className="aspect-[3/4]"/></Link>
    <div className="flex flex-1 flex-col justify-between text-sm">
      <div><p className="serif text-lg leading-tight">{l.p.name}</p><p className="mt-1 text-xs text-warm">{[l.color,l.size].filter(Boolean).join(' · ')}</p></div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 rounded-xl bg-cream px-2 py-1">
          <button aria-label="Decrease quantity" onClick={()=>setQty(l.k,l.qty-1)} className="p-1"><Minus size={14}/></button><span className="w-4 text-center">{l.qty}</span>
          <button aria-label="Increase quantity" onClick={()=>setQty(l.k,l.qty+1)} className="p-1"><Plus size={14}/></button></div>
        <p>{money(l.p.price*l.qty)}</p></div>
      <button onClick={()=>setQty(l.k,0)} className="self-start text-[11px] uppercase tracking-widest text-warm underline-offset-4 hover:underline">Remove</button>
    </div></li>)}</ul>
}

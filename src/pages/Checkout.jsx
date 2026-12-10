import {useState} from 'react'
import {Link} from 'react-router-dom'
import Img from '../components/common/Img'
import {money} from '../data/products'
import {useStore} from '../context/Store'
export default function Checkout(){
  const {lines,subtotal,shipping,clear}=useStore(),[ship,setShip]=useState('standard'),[order,setOrder]=useState(null)
  const total=subtotal+shipping+(ship==='express'?35:0)
  const submit=e=>{e.preventDefault()
    const data=Object.fromEntries(new FormData(e.target))
    // INTEGRATION POINT: create a payment session with your provider (Stripe, Paystack, Flutterwave…) using {data, lines, total}.
    setOrder({ref:'DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase(),email:data.email});clear()}
  if(order)return <div className="mx-auto max-w-xl px-6 pb-32 pt-48 text-center"><p className="eyebrow">Demo order</p><h1 className="serif mt-4 text-6xl">Thank you.</h1>
    <p className="mt-6 text-charcoal/80">Reference {order.ref}. This is a frontend demonstration — no payment was taken and no real order was placed.</p><Link to="/shop" className="btn mt-10">Continue Shopping</Link></div>
  if(!lines.length)return <div className="px-6 pb-32 pt-48 text-center"><p className="serif text-5xl">Your bag is empty</p><Link to="/shop" className="btn mt-8">Shop the collection</Link></div>
  return <form onSubmit={submit} className="mx-auto grid max-w-[1400px] gap-14 px-6 pb-32 pt-36 lg:grid-cols-12 lg:px-14">
    <div className="space-y-12 lg:col-span-7"><h1 className="serif text-6xl">Checkout</h1>
      <fieldset className="space-y-3"><legend className="eyebrow mb-4">Contact</legend><input required type="email" name="email" placeholder="Email" aria-label="Email" className="fld"/><input required name="phone" placeholder="Phone" aria-label="Phone" className="fld"/></fieldset>
      <fieldset className="grid gap-3 sm:grid-cols-2"><legend className="eyebrow mb-4">Delivery address</legend>
        <input required name="first" placeholder="First name" aria-label="First name" className="fld"/><input required name="last" placeholder="Last name" aria-label="Last name" className="fld"/>
        <input required name="address" placeholder="Address" aria-label="Address" className="fld sm:col-span-2"/><input required name="city" placeholder="City" aria-label="City" className="fld"/><input required name="country" placeholder="Country" aria-label="Country" className="fld"/></fieldset>
      <fieldset><legend className="eyebrow mb-4">Shipping method</legend><div className="space-y-3">{[['standard','Standard · 5–7 days',shipping?`${money(shipping)}`:'Complimentary'],['express','Express · 2–3 days','$35']].map(([v,l,pr])=>
        <label key={v} className={`flex cursor-pointer justify-between rounded-xl px-5 py-4 text-sm ${ship===v?'bg-cream ring-1 ring-gold':'bg-cream/60'}`}><span><input type="radio" name="ship" checked={ship===v} onChange={()=>setShip(v)} className="mr-3 accent-black"/>{l}</span><span>{pr}</span></label>)}</div></fieldset>
      <fieldset><legend className="eyebrow mb-4">Payment</legend><div className="rounded-xl bg-cream p-5 text-sm text-charcoal/80">Payment provider placeholder. Connect your gateway in <code>Checkout.jsx</code> — nothing is charged in this demo.</div></fieldset></div>
    <aside className="h-fit rounded-[18px] bg-cream p-7 lg:sticky lg:top-28 lg:col-span-5"><h2 className="serif mb-6 text-3xl">Order Summary</h2>
      <ul className="space-y-4">{lines.map(l=><li key={l.k} className="flex items-center gap-4 text-sm"><Img src={l.p.images[0]} label="" className="w-16 shrink-0 aspect-[3/4]"/><div className="flex-1"><p className="serif text-lg leading-tight">{l.p.name}</p><p className="text-xs text-warm">{[l.color,l.size].filter(Boolean).join(' · ')} × {l.qty}</p></div><p>{money(l.p.price*l.qty)}</p></li>)}</ul>
      <div className="mt-6 space-y-2 border-t border-ink/10 pt-6 text-sm"><div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="flex justify-between"><span>Shipping</span><span>{money(shipping+(ship==='express'?35:0))}</span></div><div className="flex justify-between pt-2 text-base"><span>Total</span><span>{money(total)}</span></div></div>
      <button className="btn mt-8 w-full">Place Demo Order</button></aside></form>
}

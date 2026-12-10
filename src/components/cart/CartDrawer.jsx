import {Link} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
import {X} from 'lucide-react'
import CartLines from './CartLines'
import {money} from '../../data/products'
import {useStore} from '../../context/Store'
export default function CartDrawer(){
  const {open,setOpen,lines,subtotal,shipping}=useStore(),close=()=>setOpen(false)
  return <AnimatePresence>{open&&<>
    <motion.div key="b" className="fixed inset-0 z-[60] bg-ink/40" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}/>
    <motion.aside key="d" role="dialog" aria-modal="true" aria-label="Shopping bag" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:.6,ease:[.22,1,.36,1]}}
      className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col rounded-l-[18px] bg-ivory p-6 sm:p-8">
      <div className="mb-8 flex items-center justify-between"><h2 className="serif text-3xl">Your Bag</h2><button onClick={close} aria-label="Close bag"><X strokeWidth={1.5}/></button></div>
      <div className="flex-1 overflow-y-auto pr-1"><CartLines onNavigate={close}/></div>
      {lines.length>0&&<div className="mt-6 space-y-3 pt-6 text-sm">
        <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <p className="text-xs text-warm">{shipping?'Complimentary shipping on orders over $500.':'Complimentary shipping applied.'} Taxes calculated at checkout.</p>
        <Link to="/checkout" onClick={close} className="btn w-full">Checkout</Link>
        <button onClick={close} className="w-full py-2 text-[11px] uppercase tracking-[.25em] text-warm">Continue Shopping</button></div>}
    </motion.aside></>}</AnimatePresence>
}

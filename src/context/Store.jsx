import {createContext,useContext,useEffect,useState} from 'react'
import {byId} from '../data/products'
const Ctx=createContext()
export const useStore=()=>useContext(Ctx)
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
export function StoreProvider({children}){
  const [cart,setCart]=useState(()=>load('elora-cart'))
  const [wish,setWish]=useState(()=>load('elora-wish'))
  const [open,setOpen]=useState(false)
  useEffect(()=>save('elora-cart',cart),[cart])
  useEffect(()=>save('elora-wish',wish),[wish])
  const add=(id,{size,color,qty=1}={})=>{const k=[id,size,color].join('|')
    setCart(c=>c.find(x=>x.k===k)?c.map(x=>x.k===k?{...x,qty:x.qty+qty}:x):[...c,{k,id,size,color,qty}]);setOpen(true)}
  const setQty=(k,q)=>setCart(c=>q<1?c.filter(x=>x.k!==k):c.map(x=>x.k===k?{...x,qty:q}:x))
  const toggleWish=id=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id])
  const lines=cart.map(l=>({...l,p:byId[l.id]})).filter(l=>l.p)
  const count=lines.reduce((a,l)=>a+l.qty,0)
  const subtotal=lines.reduce((a,l)=>a+l.qty*l.p.price,0)
  const shipping=!subtotal||subtotal>=500?0:25
  return <Ctx.Provider value={{lines,count,subtotal,shipping,add,setQty,clear:()=>setCart([]),wish,toggleWish,open,setOpen}}>{children}</Ctx.Provider>
}

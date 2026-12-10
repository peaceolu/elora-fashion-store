import {Link} from 'react-router-dom'
import Newsletter from '../common/Newsletter'
const COLS=[['Shop',[['Shop All','/shop'],["Women's Clothing",'/clothing'],['Jewelry','/jewelry'],['New Arrivals','/new']]],
 ['The House',[['Our Story','/story'],['Contact','/contact'],['Collections','/collections']]],
 ['Care',[['Shipping & Delivery','/contact'],['Returns & Exchanges','/contact'],['Privacy Policy','/contact'],['Terms & Conditions','/contact']]]]
export default function Footer(){
  return <footer className="bg-cream px-6 pb-10 pt-24 lg:px-14"><div className="mx-auto max-w-[1500px]">
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-4"><p className="serif text-4xl tracking-[.35em]">ÉLORA</p><p className="mt-6 max-w-xs text-sm leading-relaxed text-charcoal/80">Modern femininity, thoughtfully made. Womenswear and fine jewelry for those who dress with intention.</p></div>
      {COLS.map(([h,ls])=><div key={h} className="lg:col-span-2"><h4 className="eyebrow mb-5">{h}</h4><ul className="space-y-3 text-sm">{ls.map(([l,to])=><li key={l}><Link to={to} className="hover:text-gold">{l}</Link></li>)}</ul></div>)}
      <div className="lg:col-span-2"><h4 className="eyebrow mb-5">Follow</h4><ul className="space-y-3 text-sm"><li><a href="#" className="hover:text-gold">Instagram</a></li><li><a href="#" className="hover:text-gold">Pinterest</a></li></ul></div></div>
    <div className="mt-16 max-w-md"><h4 className="eyebrow mb-4">Newsletter</h4><Newsletter/></div>
    <p className="mt-20 text-xs text-warm">© {new Date().getFullYear()} ÉLORA. All rights reserved.</p></div></footer>
}

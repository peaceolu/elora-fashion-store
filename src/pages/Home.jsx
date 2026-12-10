import {Link} from 'react-router-dom'
import {motion,useScroll,useTransform} from 'framer-motion'
import Img from '../components/common/Img'
import Reveal from '../components/common/Reveal'
import Newsletter from '../components/common/Newsletter'
import ProductCard from '../components/products/ProductCard'
import {IMG} from '../data/images'
import {products} from '../data/products'
const pad='px-6 lg:px-14'
function Cat({to,src,label,name,cls}){
  return <Link to={to} className={`group relative block ${cls}`}><Img src={src} label={label} className="h-full w-full"/>
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ink"><span className="serif text-3xl text-[#D4AF37]">{name}</span><span className="text-[11px] uppercase tracking-[.25em] transition-transform duration-500 group-hover:translate-x-1 text-[#D4AF37]">Shop →</span></div></Link>
}
export default function Home(){
  const {scrollY}=useScroll(),y=useTransform(scrollY,[0,900],[0,140])
  const arrivals=products.filter(p=>p.isNew).slice(0,4)
  return <>
  {/* 1 HERO */}
  <section className="relative h-[100svh] min-h-[600px] overflow-hidden bg-charcoal">
    <motion.div style={{y}} className="absolute inset-x-0 -top-10 bottom-0"><Img src={IMG.hero} label="HERO IMAGE" tone="dark" lazy={false} alt="ÉLORA campaign" className="h-full !rounded-none"/></motion.div>
    <div className="absolute inset-0 bg-black/20"/>
    <div className={`absolute inset-x-0 bottom-0 pb-24 ${pad} text-ivory`}>
      <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:1.4,ease:[.22,1,.36,1]}} className="serif text-[clamp(3.2rem,10vw,9rem)] leading-[.92]">BEYOND<br/>THE ORDINARY.</motion.h1>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8,duration:1.2}}>
        <p className="mt-6 max-w-sm text-sm tracking-wide text-ivory/85">An expression of elegance, confidence and individuality.</p>
        <Link to="/shop" className="btn-light mt-10">Discover the Collection</Link></motion.div></div>
    <div className="absolute bottom-8 right-10 hidden flex-col items-center gap-3 text-[10px] uppercase tracking-[.3em] text-ivory/80 md:flex">Scroll<motion.span animate={{scaleY:[0.3,1,0.3]}} transition={{repeat:Infinity,duration:2.4}} className="h-12 w-px origin-top bg-ivory/70"/></div>
  </section>
  {/* 2 EDITORIAL */}
  <section className={`mx-auto grid max-w-[1600px] gap-10 py-28 lg:grid-cols-12 lg:py-44 ${pad}`}>
    <Reveal className="lg:col-span-5"><Img src={IMG.editorial} label="COLLECTION IMAGE" className="aspect-[3/4]"/></Reveal>
    <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-7">
      <Reveal><p className="eyebrow">The Collection</p><h2 className="serif mt-5 text-[clamp(2.8rem,6vw,5.5rem)] leading-none">THE ART OF DRESSING.</h2>
        <p className="mt-8 max-w-md leading-relaxed text-charcoal/80">Thoughtfully curated pieces for women who understand that true elegance never needs to announce itself.</p>
        <Link to="/shop" className="btn mt-10">Explore the Collection</Link></Reveal>
      <Reveal d={.15} className="mt-16 hidden w-2/3 self-end lg:block"><Img src={IMG.editorial2} label="COLLECTION IMAGE 2" className="aspect-[4/3]"/></Reveal></div>
  </section>
  {/* 3 CATEGORIES */}
  <section className={`mx-auto max-w-[1600px] pb-28 lg:pb-44 ${pad}`}>
    <Reveal className="grid gap-5 md:grid-cols-12">
      <Cat to="/clothing" src={IMG.womenswear} label="WOMENSWEAR IMAGE" name="Womenswear" cls="aspect-[4/5] md:col-span-7 md:aspect-[5/6]"/>
      <div className="grid gap-5 md:col-span-5">
        <Cat to="/jewelry" src={IMG.jewelry} label="JEWELRY IMAGE" name="Jewelry" cls="aspect-[4/3]"/>
        <Cat to="/shop?cat=accessories" src={IMG.accessories} label="ACCESSORIES IMAGE" name="Accessories" cls="aspect-[4/3]"/></div></Reveal>
  </section>
  {/* 4 NEW ARRIVALS */}
  <section className={`mx-auto max-w-[1600px] pb-28 lg:pb-44 ${pad}`}>
    <Reveal className="mb-12 flex items-end justify-between"><h2 className="serif text-5xl lg:text-6xl">The New Arrivals</h2><Link to="/new" className="border-b border-ink pb-1 text-[11px] uppercase tracking-[.25em]">View All</Link></Reveal>
    <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">{arrivals.map((p,i)=><Reveal key={p.id} d={i*.08}><ProductCard p={p}/></Reveal>)}</div>
  </section>
  {/* 5 RUNWAY EDIT */}
  <section className={`overflow-hidden bg-cream py-28 lg:py-44 ${pad}`}><div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-12">
    <Reveal className="lg:col-span-6"><Img src={IMG.runway} label="RUNWAY IMAGE" className="aspect-[4/5]"/></Reveal>
    <Reveal d={.1} className="lg:col-span-4 lg:col-start-9 lg:mt-40"><Img src={IMG.runway2} label="RUNWAY IMAGE 2" className="aspect-[3/4]"/></Reveal>
    <Reveal className="relative z-10 lg:col-span-9 lg:-mt-52 lg:col-start-5"><p className="eyebrow">The Runway Edit</p>
      <h2 className="serif mt-4 text-[clamp(3rem,9vw,8rem)] leading-[.9]">MADE TO BE REMEMBERED.</h2>
      <p className="mt-8 max-w-md text-charcoal/80">Silhouettes composed with restraint and finished with devotion — pieces that carry presence long after the room empties.</p>
      <Link to="/collections" className="btn mt-10">Discover the Featured Collection</Link></Reveal></div></section>
  {/* 6 JEWELRY SPOTLIGHT */}
  <section className={`bg-ink py-28 text-ivory lg:py-40 ${pad}`}><div className="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-12">
    <Reveal className="lg:col-span-7"><Img src={IMG.spotlight} label="JEWELRY MACRO IMAGE" tone="dark" className="aspect-[5/4]"/></Reveal>
    <Reveal d={.1} className="lg:col-span-4 lg:col-start-9"><p className="eyebrow">Fine Jewelry</p><h2 className="serif mt-5 text-[clamp(2.8rem,5.5vw,5rem)] leading-none">THE FINISHING TOUCH.</h2>
      <p className="mt-6 text-ivory/70">Because the smallest details often make the biggest statement.</p><Link to="/jewelry" className="btn-line mt-10">Explore Jewelry</Link></Reveal></div></section>
  {/* 7 BRAND STATEMENT */}
  <section className={`py-32 text-center lg:py-52 ${pad}`}><Reveal className="mx-auto max-w-4xl">
    <h2 className="serif text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.05]">STYLE IS AN EXPRESSION. ELEGANCE IS AN ATTITUDE.</h2>
    <p className="mx-auto mt-10 max-w-xl leading-relaxed text-charcoal/80">We believe in individuality, in craftsmanship you can feel, and in confidence that needs no announcement. Every ÉLORA piece is designed to outlast the season and become part of your story.</p></Reveal></section>
  {/* 8 CAMPAIGN */}
  <section className="group relative h-[90svh] min-h-[560px]"><Img src={IMG.campaign} label="CAMPAIGN IMAGE" tone="dark" alt="ÉLORA campaign" className="h-full !rounded-none"/>
    <div className="absolute inset-0 bg-black/20"/><Reveal className={`absolute inset-x-0 bottom-0 pb-16 ${pad} text-ivory`}>
      <p className="text-[11px] uppercase tracking-[.3em]">The Campaign</p><h2 className="serif mt-3 text-[clamp(2.6rem,7vw,6.5rem)] leading-none">Quiet Power.</h2><Link to="/shop" className="btn-light mt-8">Shop the Campaign</Link></Reveal></section>
  {/* 9 NEWSLETTER */}
  <section className={`bg-cream py-28 text-center lg:py-40 ${pad}`}><Reveal className="mx-auto max-w-xl">
    <h2 className="serif text-5xl lg:text-6xl">BE PART OF OUR WORLD.</h2><p className="mb-10 mt-5 text-charcoal/80">Discover new collections, exclusive releases, and stories from our world of fashion.</p><Newsletter/></Reveal></section>
  </>
}

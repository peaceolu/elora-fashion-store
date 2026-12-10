import {useEffect} from 'react'
import {Routes,Route,useLocation} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
import Nav from './components/navigation/Nav'
import CartDrawer from './components/cart/CartDrawer'
import Footer from './components/footer/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import {Wishlist,Bag,Search,Story,Contact,Collections} from './pages/Misc'
import Checkout from './pages/Checkout'
export default function App(){
  const loc=useLocation()
 useEffect(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}, [loc.pathname]);
  return <>
    <Nav/><CartDrawer/>
    <AnimatePresence mode="wait">
      <motion.main key={loc.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.45}}>
        <Routes location={loc}>
          <Route path="/" element={<Home/>}/>
          <Route path="/shop" element={<Shop title="The Collection" desc="Every piece, considered. Women's clothing, fine jewelry and accessories."/>}/>
          <Route path="/clothing" element={<Shop cat="clothing" title="Women's Clothing" desc="Fluid tailoring and quiet luxury, cut for confident movement."/>}/>
          <Route path="/jewelry" element={<Shop cat="jewelry" title="Fine Jewelry" desc="Sculpted gold-toned pieces made to be worn daily and remembered always."/>}/>
          <Route path="/new" element={<Shop onlyNew title="New Arrivals" desc="The latest additions to the house."/>}/>
          <Route path="/collections" element={<Collections/>}/>
          <Route path="/product/:id" element={<Product/>}/>
          <Route path="/wishlist" element={<Wishlist/>}/>
          <Route path="/bag" element={<Bag/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/search" element={<Search/>}/>
          <Route path="/story" element={<Story/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="*" element={<div className="px-6 pb-32 pt-48 text-center serif text-5xl">Page not found</div>}/>
        </Routes>
      </motion.main>
    </AnimatePresence>
    <Footer/>
  </>
}

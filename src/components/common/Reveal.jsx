import {motion} from 'framer-motion'
export default function Reveal({children,className='',d=0}){
  return <motion.div className={className} initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}} transition={{duration:1.1,delay:d,ease:[.22,1,.36,1]}}>{children}</motion.div>
}

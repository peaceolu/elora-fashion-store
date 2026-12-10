import {img} from '../../data/images'
// Image slot: shows the real image when the file exists, otherwise an elegant labelled placeholder.
export default function Img({src,label='IMAGE',alt='',tone='light',lazy=true,className=''}){
  const url=img(src)
  return <div className={`${className.includes('absolute')?'':'relative'} overflow-hidden rounded-[14px] ${tone==='dark'?'bg-charcoal':'bg-[#E9E4DA]'} ${className}`}>
    {url?<img src={url} alt={alt} loading={lazy?'lazy':'eager'} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"/>
    :<div role="img" aria-label={alt||label} className="absolute inset-0 grid place-items-center"><span className="text-[10px] tracking-[.35em] text-warm">{label}</span></div>}
  </div>
}

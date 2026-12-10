import {useId,useState} from 'react'
export default function Newsletter({className=''}){
  const id=useId(),[e,setE]=useState(''),[s,setS]=useState('idle')
  const submit=ev=>{ev.preventDefault();/^\S+@\S+\.\S+$/.test(e.trim())?setS('ok'):setS('err')} // INTEGRATION POINT: send e to your email provider
  if(s==='ok')return <p className="serif text-2xl">Thank you — welcome to our world.</p>
  return <form onSubmit={submit} noValidate className={className}>
    <div className="flex flex-col gap-3 sm:flex-row"><label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} type="email" value={e} onChange={x=>{setE(x.target.value);setS('idle')}} placeholder="Your email address" className="fld flex-1 !py-4"/>
      <button className="btn">Subscribe</button></div>
    {s==='err'&&<p role="alert" className="mt-3 text-xs text-[#9a4a3a]">Please enter a valid email address.</p>}
  </form>
}

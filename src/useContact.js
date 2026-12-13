import {useState} from 'react'

export function useContact() {
  const [name,setName]=useState('')
  const [tel,setTel]=useState('')
  const [status,setStatus]=useState('')
  async function sent_mesj(event) {
    event.preventDefault()
    if (status==='sending') return
    if (!name.trim() || !tel.trim()) return setStatus('required')
    setStatus('sending')
    try {
      const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contact:name,message:tel})})
      if (res.ok && (await res.json()).ok) {
        setName('')
        setTel('')
        setStatus('delivered')
        return
      }
    } catch { /* Keep the message available for manual sending. */ }
    setStatus('fallback')
  }
  return {name,setName,tel,setTel,status,sent_mesj}
}

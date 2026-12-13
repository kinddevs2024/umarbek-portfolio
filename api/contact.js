const recent = new Map()
export default async function handler(req, res) {
  res.setHeader('Cache-Control','no-store')
  if (req.method !== 'POST') return res.status(405).end()
  if (!req.headers['content-type']?.startsWith('application/json') ||
      req.headers.origin !== 'https://' + req.headers.host) return res.status(403).end()
  const {contact, message} = req.body || {}
  if (![contact,message].every(v => typeof v === 'string' && v.trim()) ||
      contact.length > 150 || message.length > 2000) return res.status(400).end()
  const {TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat} = process.env
  if (!token || !chat) return res.status(503).end()
  const now = Date.now()
  const ip = req.headers['x-real-ip'] || req.socket.remoteAddress
  for (const [key, at] of recent) if (now-at>30000) recent.delete(key)
  if (recent.has(ip)) return res.status(429).end()
  recent.set(ip,now)
  try {
    const result = await fetch('https://api.telegram.org/bot'+token+'/sendMessage', {
      method:'POST', headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(7000),
      body:JSON.stringify({chat_id:chat,text:['Portfolio',contact.trim(),message.trim()].join('\n'),disable_web_page_preview:true})
    })
    if (result.ok && (await result.json()).ok) return res.status(200).json({ok:true})
  } catch { /* Never log request URLs containing the bot token. */ }
  return res.status(502).end()
}

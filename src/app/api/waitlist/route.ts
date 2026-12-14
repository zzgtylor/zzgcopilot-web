const tiers = ['practice-kit', 'template-pack', 'system-course']
const emailPattern = /^[^\s@<>\x00-\x1f\x7f]+@[^\s@<>\x00-\x1f\x7f]+\.[^\s@<>\x00-\x1f\x7f]+$/
const error = (message: string, status: number) => Response.json({ error: message }, { status })

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return error('请求来源无效', 403)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return error('请提交 JSON 数据', 415)
  const data = await request.json().catch(() => null)
  if (!data || typeof data !== 'object' || !('email' in data) || !('source' in data) || !('tier' in data) || typeof data.tier !== 'string' || Object.keys(data).some(k => !['email', 'tier', 'source'].includes(k))) return error('登记信息无效', 400)
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  if (email.length > 254 || !emailPattern.test(email)) return error('请输入有效的邮箱地址', 400)
  if (!tiers.includes(data.tier) || data.source !== 'homepage') return error('登记档位或来源无效', 400)
  const key = process.env.RESEND_API_KEY
  const to = process.env.WAITLIST_NOTIFY_EMAIL?.trim()
  if (!key || !to || !emailPattern.test(to)) return error('候补登记暂未开放', 503)
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${email.toLowerCase()}:${data.tier}:${data.source}`))
    const id = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(9000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': `waitlist-${id}` },
      body: JSON.stringify({ from: 'ZZGCopilot <waitlist@zzgcopilot.com>', to: [to], subject: `候补登记：${data.tier}`, text: `邮箱：${email.toLowerCase()}\n档位：${data.tier}\n来源：${data.source}` }),
    })
    const result = response.ok ? await response.json() : null
    if (result && typeof result === 'object' && 'id' in result && typeof result.id === 'string' && result.id) return Response.json({ ok: true })
  } catch {}
  return error('暂时无法确认登记，请稍后重试', 502)
}

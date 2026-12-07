import type { VercelRequest, VercelResponse } from '@vercel/node'
import { withHandler } from '../_lib/withHandler.js'
import { insertLead } from '../_lib/leads.js'

const WEB3FORMS_ACCESS_KEY = 'dd872ed7-0fed-4ea6-89ae-8a3772dfb3bd'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, company, source, botcheck } = req.body ?? {}

  if (botcheck) {
    return res.status(200).json({ ok: true })
  }

  if (typeof email !== 'string' || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'A valid email is required' })
  }

  const cleanName = typeof name === 'string' ? name.trim().slice(0, 200) : ''
  const cleanCompany = typeof company === 'string' ? company.trim().slice(0, 200) : ''
  const cleanSource = typeof source === 'string' ? source.trim().slice(0, 200) : ''

  await insertLead({ name: cleanName, email: email.trim(), company: cleanCompany, source: cleanSource })

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Still Real 2027 report download — ${email}`,
      from_name: cleanName || email,
      name: cleanName,
      email,
      company: cleanCompany,
      source: cleanSource,
    }),
  }).catch((err) => console.error('Web3Forms notification failed:', err))

  return res.status(200).json({ ok: true })
}

export default withHandler(handler)

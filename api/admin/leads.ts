import type { VercelRequest, VercelResponse } from '@vercel/node'
import { isAdminRequest } from '../_lib/auth.js'
import { listLeads } from '../_lib/leads.js'
import { withHandler } from '../_lib/withHandler.js'

async function handler(req: VercelRequest, res: VercelResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const leads = await listLeads()
  return res.status(200).json({ leads })
}

export default withHandler(handler)

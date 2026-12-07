import { getSql } from './db.js'

export interface ReportLead {
  id: number
  name: string | null
  email: string
  company: string | null
  source: string | null
  created_at: string
}

export async function insertLead(input: { name?: string; email: string; company?: string; source?: string }) {
  const sql = getSql()
  await sql`
    INSERT INTO report_leads (name, email, company, source)
    VALUES (${input.name ?? null}, ${input.email}, ${input.company ?? null}, ${input.source ?? null})
  `
}

export async function listLeads(): Promise<ReportLead[]> {
  const sql = getSql()
  const rows = await sql`SELECT * FROM report_leads ORDER BY created_at DESC`
  return rows as ReportLead[]
}

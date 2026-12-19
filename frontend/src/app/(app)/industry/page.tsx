import type { Metadata } from 'next'
import { apiFetch } from '@/lib/api'
import { PageHead } from '../_shared/PageHead'
import { IndustryClient } from './IndustryClient'
import { INDUSTRY_TABS } from './tabs'

export const metadata: Metadata = { title: 'Industry' }

export default async function IndustryPage() {
  const res = await apiFetch('/industry')
  const projects = res.ok ? await res.json() : []
  return (
    <>
      <PageHead title="Industry" tabs={INDUSTRY_TABS} />
      <div className="v2-port"><IndustryClient initialProjects={projects} /></div>
    </>
  )
}

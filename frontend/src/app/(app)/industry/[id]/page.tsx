import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { apiFetch } from '@/lib/api'
import { PageHead } from '../../_shared/PageHead'
import { INDUSTRY_TABS } from '../tabs'
import { ProjectDetailClient } from './ProjectDetailClient'

export const metadata: Metadata = { title: 'Industry project' }

export default async function ProjectPage({ params }: { params: { id: string } }) {
  const [projectRes, locRes] = await Promise.all([
    apiFetch(`/industry/${params.id}`),
    apiFetch('/locations'),
  ])
  if (!projectRes.ok) notFound()
  const project = await projectRes.json()
  const locations = locRes.ok ? await locRes.json() : []
  return (
    <>
      <PageHead title="Project" tabs={INDUSTRY_TABS}>
        <Link href={`/buying?projects=${params.id}`}>Buy what&apos;s missing</Link>
      </PageHead>
      <div className="v2-port"><ProjectDetailClient project={project} locations={locations} /></div>
    </>
  )
}

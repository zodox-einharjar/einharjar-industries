import type { Metadata } from 'next'
import { apiFetch } from '@/lib/api'
import { PageHead } from '../../_shared/PageHead'
import { INDUSTRY_TABS } from '../tabs'
import { NewProjectClient } from './NewProjectClient'

export const metadata: Metadata = { title: 'New industry project' }

export default async function NewProjectPage() {
  const res = await apiFetch('/locations')
  const locations = res.ok ? await res.json() : []
  return (
    <>
      <PageHead title="New project" tabs={INDUSTRY_TABS} />
      <div className="v2-port"><NewProjectClient locations={locations} /></div>
    </>
  )
}

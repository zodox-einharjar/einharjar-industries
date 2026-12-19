import type { Metadata } from 'next'
import { PageHead } from '../../../_shared/PageHead'
import { DOCTRINE_TABS } from '../../tabs'
import { FitDetailClient } from './FitDetailClient'

export const metadata: Metadata = { title: 'Fit' }

export default function FitDetailPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: { from?: string }
}) {
  return (
    <>
      <PageHead title="Doctrines" tabs={DOCTRINE_TABS} />
      <div className="v2-port">
        <FitDetailClient id={+params.id} fromDoctrineId={searchParams.from ? +searchParams.from : null} />
      </div>
    </>
  )
}

import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHead } from '../../_shared/PageHead'
import { DOCTRINE_TABS } from '../tabs'
import { AvailabilityClient } from './AvailabilityClient'

export const metadata: Metadata = { title: 'Edit doctrines' }

export default function ManageDoctrinesPage() {
  return (
    <>
      <PageHead title="Doctrines" tabs={DOCTRINE_TABS} />
      <div className="v2-port">
        <Suspense><AvailabilityClient /></Suspense>
      </div>
    </>
  )
}

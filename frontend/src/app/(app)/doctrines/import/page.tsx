import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHead } from '../../_shared/PageHead'
import { DOCTRINE_TABS } from '../tabs'
import { DoctrineImportClient } from './DoctrineImportClient'

export const metadata: Metadata = { title: 'Bulk import doctrines' }

export default function DoctrineImportPage() {
  return (
    <>
      <PageHead title="Doctrines" tabs={DOCTRINE_TABS} />
      <div className="v2-port">
        <Suspense><DoctrineImportClient /></Suspense>
      </div>
    </>
  )
}

import type { Metadata } from 'next'
import { ContractsClient } from './ContractsClient'
import { PageHead } from '../_shared/PageHead'

export const metadata: Metadata = { title: 'Contracts' }

export default function TrialContractsPage() {
  return (
    <>
      <PageHead title="Contracts" />
      <div className="v2-port"><ContractsClient /></div>
    </>
  )
}

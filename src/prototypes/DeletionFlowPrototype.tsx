import { useState } from 'react'
import { Box } from '@yahoo/uds'
import { ActiveSubscriptionPage } from '../components/ActiveSubscriptionPage'
import { ActiveSubscriptionWcsPage } from '../components/ActiveSubscriptionWcsPage'
import { DeleteAccountMailFlowPage } from '../components/DeleteAccountMailFlowPage'
import { DeleteAccountCompletePage } from '../components/delete-account/DeleteAccountCompletePage'
import { PrivacyControlsPage } from '../components/delete-account/PrivacyControlsPage'

export type DeletionFlowPage =
  | 'privacy-controls'
  | 'complete'
  | 'wcs'
  | 'active-subscription'
  | 'active-subscription-wcs'

type DeletionFlowPrototypeProps = {
  page: DeletionFlowPage
  onNavigate: (page: DeletionFlowPage) => void
}

export function DeletionFlowPrototype({
  page,
  onNavigate,
}: DeletionFlowPrototypeProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      flexGrow="1"
      width="full"
      className="min-h-0"
    >
      {page === 'privacy-controls' ? (
        <PrivacyControlsPage onNavigate={onNavigate} />
      ) : page === 'complete' ? (
        <DeleteAccountCompletePage onNavigate={onNavigate} />
      ) : page === 'wcs' ? (
        <DeleteAccountMailFlowPage />
      ) : page === 'active-subscription' ? (
        <ActiveSubscriptionPage />
      ) : (
        <ActiveSubscriptionWcsPage />
      )}
    </Box>
  )
}

export const deletionFlowPageOptions = [
  { label: 'Privacy controls (A01)', value: 'privacy-controls' },
  { label: 'Complete — no blockers (A02)', value: 'complete' },
  { label: 'Active subscription', value: 'active-subscription' },
  { label: 'Active subscription + wallet', value: 'active-subscription-wcs' },
  { label: 'WCS', value: 'wcs' },
] as const

export function useDeletionFlowPageState() {
  return useState<DeletionFlowPage>('privacy-controls')
}

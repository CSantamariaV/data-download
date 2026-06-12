import { Box } from '@yahoo/uds'
import { UniversalHeader } from '../UniversalHeader'
import type { DeletionFlowPage } from '../../prototypes/DeletionFlowPrototype'
import { DeleteAccountRequestContent } from './DeleteAccountRequestContent'
import { MODAL_ACCOUNT_USERNAME, PageFooter } from './shared'

type DeleteAccountCompletePageProps = {
  onNavigate: (page: DeletionFlowPage) => void
}

/**
 * A02 — Delete Account — Mail Account Flow — All Personalizad 36 (Figma 3693:32610).
 * Complete path with no subscription or wallet blockers; delete CTA is enabled.
 */
export function DeleteAccountCompletePage({
  onNavigate,
}: DeleteAccountCompletePageProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      flexGrow="1"
      width="full"
      backgroundColor="primary"
      className="min-h-0"
    >
      <UniversalHeader
        userInitials="J"
        accountEmail={MODAL_ACCOUNT_USERNAME}
      />

      <Box
        as="main"
        display="block"
        flexGrow="1"
        width="full"
        spacingBottom="16"
        spacingTop="4"
        className="mx-auto w-full max-w-[90rem] px-8"
      >
        <Box display="grid" width="full" className="grid-cols-12 gap-6">
          <Box
            display="block"
            width="full"
            spacingTop="8"
            className="col-span-full min-w-0 md:col-span-8 md:col-start-3"
          >
            <DeleteAccountRequestContent
              showBackButton
              onBack={() => onNavigate('privacy-controls')}
            />
          </Box>
        </Box>
      </Box>

      <PageFooter />
    </Box>
  )
}

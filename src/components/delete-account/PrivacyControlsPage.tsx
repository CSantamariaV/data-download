import { DataBook, Emails, Trash } from '@yahoo/uds-icons'
import { Box, VStack } from '@yahoo/uds'
import { MailMasthead } from '../MailMasthead'
import { PageFooter } from './shared'
import { PrivacyControlsCard } from './privacy-controls/PrivacyControlsCard'
import { PrivacyControlsSection } from './privacy-controls/PrivacyControlsSection'
import type { DeletionFlowPage } from '../../prototypes/DeletionFlowPrototype'

type PrivacyControlsPageProps = {
  onNavigate: (page: DeletionFlowPage) => void
  /** When set, opens delete flow in-place (e.g. modal) instead of navigating to A02. */
  onDeleteAccountClick?: () => void
}

/**
 * A01 — Delete Account — Privacy Controls (Figma node 2903:17972).
 * Entry point for the account deletion flow.
 */
export function PrivacyControlsPage({
  onNavigate,
  onDeleteAccountClick,
}: PrivacyControlsPageProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      flexGrow="1"
      width="full"
      backgroundColor="primary"
      className="min-h-0"
    >
      <MailMasthead userInitials="J" />

      <Box
        as="main"
        display="block"
        flexGrow="1"
        width="full"
        spacingTop="8"
        spacingBottom="16"
        overflowY="auto"
        className="min-h-0"
      >
        <Box
          display="block"
          width="full"
          className="mx-auto w-full max-w-[54.25rem] px-8"
        >
          <VStack
            gap="16"
            alignItems="stretch"
            justifyContent="flex-start"
            width="full"
          >
            <PrivacyControlsSection title="Manage your information">
              <PrivacyControlsCard
                icon={Emails}
                title="Manage your Yahoo Mail marketing communications"
                description="Decide which Yahoo marketing emails to receive in your inbox."
                showChevron
              />
              <PrivacyControlsCard
                icon={DataBook}
                title="Download and view your Yahoo data"
                description="Request a download of the personal data we have collected about you."
                showChevron
              />
              <PrivacyControlsCard
                icon={Trash}
                title="Delete your Yahoo account"
                description="Request a deletion of your Yahoo data."
                showChevron
                onClick={() =>
                  onDeleteAccountClick
                    ? onDeleteAccountClick()
                    : onNavigate('complete')
                }
                isLast
              />
            </PrivacyControlsSection>
          </VStack>
        </Box>
      </Box>

      <PageFooter />
    </Box>
  )
}

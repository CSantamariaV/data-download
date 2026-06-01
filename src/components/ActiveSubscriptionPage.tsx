import { Box, Button, Text, VStack } from '@yahoo/uds'
import { ArrowLeft } from '@yahoo/uds-icons'
import { UniversalHeader } from './UniversalHeader'
import { SubscriptionBlockedBanner } from './BlockedSubscriptionPrototype'
import {
  ChecklistSection,
  DeleteAccountPageTitle,
  DisabledDeleteAccountButton,
  MODAL_ACCOUNT_USERNAME,
  niceToHaveRows,
  PageFooter,
  WhatHappensNextSection,
} from './delete-account/shared'

/**
 * Active subscription blocked state — Figma node 3675:6094
 * (A02 - Delete Account - Mail Account Flow - All Personalizad 33).
 */
export function ActiveSubscriptionPage() {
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
            <Button
              type="button"
              variant="tertiary"
              size="sm"
              startIcon={ArrowLeft}
              onClick={() => {}}
              className="shrink-0"
            >
              Back to Privacy Controls
            </Button>

            <DeleteAccountPageTitle />

            <Box display="block" width="full" spacingBottom="8">
              <SubscriptionBlockedBanner />
            </Box>

            <VStack
              gap="6"
              alignItems="stretch"
              justifyContent="flex-start"
              width="full"
            >
              <Text
                as="h2"
                variant="title2/emphasized"
                color="primary"
                width="full"
              >
                Before you continue
              </Text>
              <ChecklistSection rows={niceToHaveRows} />
            </VStack>

            <Box display="block" width="full" spacingTop="16">
              <WhatHappensNextSection />
            </Box>

            <DisabledDeleteAccountButton title="Resolve your subscription before you can delete your account." />
          </Box>
        </Box>
      </Box>

      <PageFooter />
    </Box>
  )
}

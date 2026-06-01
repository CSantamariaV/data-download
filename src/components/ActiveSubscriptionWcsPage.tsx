import { Box, Button, Divider, Text, VStack } from '@yahoo/uds'
import { ArrowLeft } from '@yahoo/uds-icons'
import { SubscriptionBlockedBanner } from './BlockedSubscriptionPrototype'
import { UniversalHeader } from './UniversalHeader'
import {
  ChecklistSection,
  DeleteAccountPageTitle,
  DisabledDeleteAccountButton,
  fantasyWalletBlockerRow,
  MODAL_ACCOUNT_USERNAME,
  niceToHaveRows,
  PageFooter,
  WhatHappensNextSection,
} from './delete-account/shared'

/**
 * Active subscription + fantasy wallet (WCS chrome) — Figma node 3640:24320
 * (A02 - Delete Account - Mail Account Flow - All Personalizad 31).
 */
export function ActiveSubscriptionWcsPage() {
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
              gap="10"
              alignItems="stretch"
              justifyContent="flex-start"
              width="full"
            >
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
                  And, before you continue
                </Text>
                <ChecklistSection rows={[fantasyWalletBlockerRow]} gap="8" />
              </VStack>

              <Divider variant="muted" width="full" />

              <VStack
                gap="6"
                alignItems="stretch"
                justifyContent="flex-start"
                width="full"
              >
                <Text
                  as="h2"
                  variant="label1/emphasized"
                  color="primary"
                  width="full"
                >
                  And nice to have...
                </Text>
                <ChecklistSection rows={niceToHaveRows} />
              </VStack>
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

import { Box, Link, Text, VStack } from '@yahoo/uds'

/**
 * Fantasy wallet soft-block: Figma **3564:18742** — spectrum **brown / 3** background,
 * **orange / 12** text (`bg-brown-3`, `text-orange-12`).
 */
export function WalletSoftBlockBanner() {
  return (
    <Box
      display="flex"
      flexDirection="row"
      alignItems="flex-start"
      justifyContent="flex-start"
      width="full"
      borderRadius="md"
      spacing="4"
      className="bg-brown-3"
    >
      <VStack
        gap="1"
        alignItems="flex-start"
        justifyContent="flex-start"
        width="full"
      >
        <Text variant="label1/emphasized" className="text-orange-12">
          You have funds in your Fantasy Sports wallet.
        </Text>
        <Text as="p" variant="label3" width="full" className="text-orange-12">
          After deletion, you won&apos;t be able to access these funds.{' '}
          <Link
            href="https://sports.yahoo.com/dailyfantasy/account/profile"
            variant="tertiary"
            textVariant="label3"
            alwaysUnderline
            className="text-orange-12 shrink-0"
          >
            Withdraw funds
          </Link>
        </Text>
      </VStack>
    </Box>
  )
}

/**
 * Inline subscription alert: spectrum **sunset / 2** background, **orange / 12** text (Tailwind `bg-sunset-2`, `text-orange-12`).
 */
export function SubscriptionBlockedBanner() {
  return (
    <Box
      display="flex"
      flexDirection="row"
      alignItems="flex-start"
      justifyContent="flex-start"
      width="full"
      borderRadius="md"
      spacing="4"
      className="bg-sunset-2"
    >
      <VStack
        gap="1"
        alignItems="flex-start"
        justifyContent="flex-start"
        width="full"
      >
        <Text variant="label1/emphasized" className="text-orange-12">
          You can&apos;t delete this account yet
        </Text>
        <Text as="p" variant="label3" width="full" className="text-orange-12">
          This account has an active subscription. Cancel it in{' '}
          <Link
            href="#"
            variant="tertiary"
            textVariant="label3"
            alwaysUnderline
            className="text-orange-12 shrink-0"
          >
            Subscriptions
          </Link>{' '}
          first. You can request account deletion 90 days after the paid term
          ends.
        </Text>
      </VStack>
    </Box>
  )
}

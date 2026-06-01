import type { ReactNode } from 'react'
import { Box, Button, HStack, Link, Text, VStack } from '@yahoo/uds'

export const MODAL_ACCOUNT_USERNAME = 'janedoe123@yahoo.com'

/** Figma delete CTA — button/primary background */
export const DELETE_CTA_COLOR = '#d30d2e'

export type ChecklistRow = {
  emoji: string
  body: ReactNode
}

export const niceToHaveRows: ChecklistRow[] = [
  {
    emoji: '📧',
    body: (
      <Text as="span" variant="label2" color="primary">
        Save any Mail messages or attachments you want to keep. You can forward
        messages to another email address or download attachments to your
        computer. Learn how to{' '}
        <Link
          href="https://help.yahoo.com/kb/download-email-yahoo-mail-third-party-sln28681.html"
          variant="primary"
          textVariant="label2"
          alwaysUnderline
        >
          download your emails
        </Link>
        .
      </Text>
    ),
  },
  {
    emoji: '📁',
    body: (
      <Text as="span" variant="label2" color="primary">
        You can request a copy of your account data in your{' '}
        <Link href="#" variant="primary" textVariant="label2" alwaysUnderline>
          privacy controls
        </Link>
        . Wait until you receive your file before deleting your account.
      </Text>
    ),
  },
]

/** Figma 3640:24336 — fantasy wallet blocker with balance. */
export const fantasyWalletBlockerRow: ChecklistRow = {
  emoji: '✨',
  body: (
    <Text as="span" variant="label2" color="primary">
      Withdraw $12.34 from your{' '}
      <Link
        href="https://sports.yahoo.com/dailyfantasy/account/profile"
        variant="primary"
        textVariant="label2"
        alwaysUnderline
      >
        Fantasy Sports wallet
      </Link>
      . After deletion, you won&apos;t be able to access to these funds.
    </Text>
  ),
}

export const beforeYouContinueRows: ChecklistRow[] = [
  {
    emoji: '💳',
    body: (
      <Text as="span" variant="label2" color="primary">
        Check for{' '}
        <Link href="#" variant="primary" textVariant="label2" alwaysUnderline>
          Subscriptions
        </Link>
        . You can only delete your account if it has no remaining balance and
        it&apos;s been 90 days since the end of the paid term for any canceled
        subscriptions.
      </Text>
    ),
  },
  {
    emoji: '✨',
    body: (
      <Text as="span" variant="label2" color="primary">
        Withdraw funds from your{' '}
        <Link
          href="https://sports.yahoo.com/dailyfantasy/account/profile"
          variant="primary"
          textVariant="label2"
          alwaysUnderline
        >
          Fantasy Sports wallet
        </Link>
        . After deletion, you won&apos;t be able to access to these funds.
      </Text>
    ),
  },
  ...niceToHaveRows,
]

type WhatHappensNextRow = {
  title: string
  description: ReactNode
}

export const whatHappensNextRows: WhatHappensNextRow[] = [
  {
    title: 'Your account is immediately deactivated.',
    description:
      'You stop receiving emails to your Yahoo Mail mailbox. People who email you may receive a bounce-back message.',
  },
  {
    title: 'We schedule your account for deletion.',
    description:
      'We wait [30] days for security purposes in case the request wasn\u2019t made by you.',
  },
  {
    title: 'We notify you.',
    description: (
      <>
        <Text as="span" variant="label3" color="secondary">
          We&apos;ll send a confirmation email to your backup email{' '}
        </Text>
        <Text as="span" variant="label3/emphasized" color="secondary">
          [email@emailaddress.com]
        </Text>
        <Text as="span" variant="label3" color="secondary">
          {' '}
          when your account is scheduled for deletion. To change this address,
          go to{' '}
        </Text>
        <Link
          href="https://login.yahoo.com/myaccount/security"
          variant="primary"
          textVariant="label3"
          alwaysUnderline
        >
          Ways of signing in
        </Link>
        <Text as="span" variant="label3" color="secondary">
          .
        </Text>
      </>
    ),
  },
  {
    title: 'After [30] days, your account is permanently deleted.',
    description: (
      <>
        <Text as="span" variant="label3" color="secondary">
          We delete or anonymize your account data and settings. View details
          in our{' '}
        </Text>
        <Link href="#" variant="primary" textVariant="label3" alwaysUnderline>
          Privacy Policy.
        </Link>
      </>
    ),
  },
]

export function ChecklistSection({
  rows,
  gap = '8',
}: {
  rows: ChecklistRow[]
  gap?: '8' | '10'
}) {
  return (
    <Box
      as="ul"
      display="flex"
      flexDirection="column"
      rowGap={gap}
      alignItems="stretch"
      width="full"
      style={{ listStyle: 'none', margin: 0, padding: 0 }}
    >
      {rows.map((row, index) => (
        <Box
          as="li"
          key={`${row.emoji}-${index}`}
          display="flex"
          flexDirection="row"
          alignItems="flex-start"
          columnGap="6"
          width="full"
        >
          <Text
            as="span"
            color="primary"
            aria-hidden
            className="shrink-0"
            style={{ fontSize: '2rem', lineHeight: '2.125rem' }}
          >
            {row.emoji}
          </Text>
          <Box display="block" flexGrow="1" width="full" spacingTop="1">
            {row.body}
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export function PageFooter() {
  return (
    <Box
      as="footer"
      display="block"
      width="full"
      backgroundColor="secondary"
      spacingVertical="6"
      spacingHorizontal="6"
    >
      <HStack
        width="full"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        columnGap="6"
        rowGap="4"
        className="mx-auto w-full max-w-[90rem] px-8"
      >
        <HStack
          gap="6"
          alignItems="center"
          justifyContent="flex-start"
          flexWrap="wrap"
        >
          <HStack gap="1" alignItems="center" flexWrap="wrap">
            <Link href="#" variant="secondary" textVariant="label3">
              Terms
            </Link>
            <Text as="span" variant="label3" color="secondary">
              {' '}
              and{' '}
            </Text>
            <Link href="#" variant="secondary" textVariant="label3">
              Privacy Policy
            </Link>
          </HStack>
          <HStack gap="1" alignItems="center" justifyContent="flex-start">
            <Link href="#" variant="secondary" textVariant="label3">
              Your Privacy Choices
            </Link>
            <img
              src="/privacy-choices-badge.svg"
              alt=""
              width={24}
              height={11}
              aria-hidden
              className="shrink-0"
            />
          </HStack>
          <Link href="#" variant="secondary" textVariant="label3">
            CA Privacy Notice
          </Link>
        </HStack>
        <Link href="#" variant="secondary" textVariant="label3">
          Help
        </Link>
      </HStack>
    </Box>
  )
}

export function WhatHappensNextSection() {
  return (
    <VStack
      width="full"
      gap="6"
      alignItems="stretch"
      justifyContent="flex-start"
    >
      <Text
        as="h2"
        variant="title2/emphasized"
        color="primary"
        width="full"
      >
        What happens next
      </Text>

      <Box
        display="block"
        width="full"
        borderRadius="md"
        backgroundColor="primary"
        borderWidth="thin"
        borderColor="secondary"
        spacingHorizontal="6"
        spacingVertical="3"
      >
        <VStack
          gap="0"
          alignItems="stretch"
          justifyContent="flex-start"
          width="full"
        >
          {whatHappensNextRows.map((row, index) => (
            <Box
              key={row.title}
              display="block"
              width="full"
              spacingVertical="3"
            >
              <VStack
                gap="1"
                alignItems="stretch"
                justifyContent="flex-start"
                width="full"
              >
                <HStack
                  gap="1"
                  alignItems="flex-start"
                  justifyContent="flex-start"
                  width="full"
                >
                  <Text
                    variant="label2/emphasized"
                    color="primary"
                    className="shrink-0 whitespace-nowrap"
                  >
                    {index + 1}.
                  </Text>
                  <Text
                    variant="label2/emphasized"
                    color="primary"
                    style={{ flex: '1 1 auto', minWidth: 0 }}
                  >
                    {row.title}
                  </Text>
                </HStack>
                <Box display="block" width="full" spacingStart="2">
                  {typeof row.description === 'string' ? (
                    <Text variant="label3" color="secondary">
                      {row.description}
                    </Text>
                  ) : (
                    row.description
                  )}
                </Box>
              </VStack>
            </Box>
          ))}
        </VStack>
      </Box>
    </VStack>
  )
}

export function DeleteAccountPageTitle() {
  return (
    <VStack
      gap="2"
      alignItems="stretch"
      justifyContent="flex-start"
      width="full"
      spacingTop="4"
      spacingBottom="8"
    >
      <Text
        as="h1"
        variant="display1/emphasized"
        color="primary"
        width="full"
      >
        Request to delete your account data
      </Text>
      <Text as="p" variant="label3" color="primary" width="full">
        Deleting your account is permanent. Review this information before you
        continue.
      </Text>
    </VStack>
  )
}

const deleteAccountButtonStyle = {
  borderRadius: '9999px',
  minWidth: '28rem',
  minHeight: '3.5rem',
  backgroundColor: DELETE_CTA_COLOR,
  borderColor: DELETE_CTA_COLOR,
} as const

const deleteAccountButtonContentStyle = {
  fontWeight: 600,
  fontSize: '18px',
  color: '#ffffff',
} as const

export function DeleteAccountButton({
  disabled = false,
  onClick,
  title,
}: {
  disabled?: boolean
  onClick?: () => void
  title?: string
}) {
  return (
    <HStack
      width="full"
      justifyContent="center"
      alignItems="center"
      spacingTop="10"
    >
      <Button
        type="button"
        variant="primary"
        size="lg"
        className="shrink-0"
        disabled={disabled}
        title={title}
        onClick={onClick}
        slotProps={{
          content: {
            style: deleteAccountButtonContentStyle,
          },
        }}
        style={{
          ...deleteAccountButtonStyle,
          ...(disabled ? { opacity: 0.2 } : {}),
        }}
      >
        Delete account
      </Button>
    </HStack>
  )
}

export function DisabledDeleteAccountButton({
  title = 'Resolve blockers before you can delete your account.',
}: {
  title?: string
}) {
  return <DeleteAccountButton disabled title={title} />
}

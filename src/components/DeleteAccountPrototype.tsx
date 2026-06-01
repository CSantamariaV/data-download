import { useEffect, useState, type ReactNode } from 'react'
import {
  Box,
  Button,
  cx,
  Divider,
  HStack,
  Input,
  Link,
  Text,
  VStack,
} from '@yahoo/uds'
import {
  SubscriptionBlockedBanner,
  WalletSoftBlockBanner,
} from './BlockedSubscriptionPrototype'
import { SignInMarketingSplit } from './SignInMarketingSplit'
import { UniversalHeader } from './UniversalHeader'
import { Modal, SegmentedControl, useModalStore } from '@yahoo/uds/experimental/client'
import { Desktop, MobilePhone } from '@yahoo/uds-icons'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../modalPresentation'

/** Demo account identifier shown in the confirmation modal (matches Figma). */
const MODAL_ACCOUNT_USERNAME = 'janedoe123@yahoo.com'

const DELETION_WAITING_PERIOD = '[30 days]'

function AccountDeletionBlockedBySubscriptionFinal() {
  return (
    <VStack
      gap="6"
      alignItems="stretch"
      justifyContent="flex-start"
      width="full"
      spacingTop="8"
    >
      <Text
        as="h1"
        variant="display1/emphasized"
        color="primary"
        width="full"
        style={{ fontSize: '40px', lineHeight: '44px' }}
      >
        Can&apos;t delete your account right now
      </Text>
      <Text
        as="p"
        variant="body1"
        color="primary"
        width="full"
        style={{ fontSize: '20px', lineHeight: '28px' }}
      >
        You have an active subscription. You can only delete your account if
        it has no remaining balance and it&apos;s been 90 days since the end of
        the paid term for any canceled subscriptions. View and manage any
        active paid services in{' '}
        <Link
          href="#"
          variant="primary"
          textVariant="body1"
          style={{ fontSize: '20px', lineHeight: '28px' }}
        >
          Subscriptions
        </Link>
        .
      </Text>
    </VStack>
  )
}

function AccountDeletionScheduledConfirmation() {
  return (
    <VStack
      gap="6"
      alignItems="stretch"
      justifyContent="flex-start"
      width="full"
      spacingTop="8"
    >
      <Text
        as="h1"
        variant="display1/emphasized"
        color="primary"
        width="full"
        style={{ fontSize: '40px', lineHeight: '44px' }}
      >
        Account scheduled for deletion
      </Text>

      <VStack
        gap="6"
        alignItems="stretch"
        justifyContent="flex-start"
        width="full"
      >
        <Text
          variant="body1"
          color="primary"
          width="full"
          style={{ fontSize: '20px', lineHeight: '28px' }}
        >
          Your Yahoo account has been deactivated and will be permanently deleted
          after the {DELETION_WAITING_PERIOD} waiting period.
        </Text>

        <Box
          display="block"
          width="full"
          borderRadius="md"
          backgroundColor="warning-secondary"
          spacing="4"
        >
          <Text
            variant="body1"
            color="warning"
            width="full"
            style={{ fontSize: '20px', lineHeight: '28px' }}
          >
            If you sign in to this account during the waiting period, you will
            reactivate your account and cancel the scheduled deletion.
          </Text>
        </Box>

        <Text
          as="p"
          variant="body1"
          color="primary"
          width="full"
          style={{ fontSize: '20px', lineHeight: '28px' }}
        >
          You can sign in with a different account or{' '}
          <Link
            href="#"
            variant="primary"
            textVariant="body1"
            alwaysUnderline
            style={{ fontSize: '20px', lineHeight: '28px' }}
          >
            create a new one
          </Link>
          . And you can always explore Yahoo without signing in.
        </Text>
      </VStack>
    </VStack>
  )
}

const checklistItems: { emoji: string; body: ReactNode }[] = [
  {
    emoji: '💳',
    body: (
      <Text as="span" variant="label3" color="primary">
        View and manage any active paid services in{' '}
        <Link href="#" variant="primary" textVariant="label3">
          Subscriptions
        </Link>
        . Note that you can only delete your account if it has no remaining balance
        and it has been 90 days since the end of the paid term for any canceled
        subscriptions.
      </Text>
    ),
  },
  {
    emoji: '✨',
    body: (
      <Text as="span" variant="label3" color="primary">
        Withdraw $12.34 from your{' '}
        <Link
          href="https://sports.yahoo.com/dailyfantasy/account/profile"
          variant="primary"
          textVariant="label3"
        >
          Fantasy Sports wallet
        </Link>
        . After deletion, you won&apos;t be able to access these funds.
      </Text>
    ),
  },
  {
    emoji: '📧',
    body: (
      <Text as="span" variant="label3" color="primary">
        Check for important messages or information in Mail that you want to keep.
        You may want to forward some messages to another email address or save
        certain attachments to your computer. If you want, you can download your
        emails by following the instructions in this{' '}
        <Link
          href="https://help.yahoo.com/kb/download-email-yahoo-mail-third-party-sln28681.html"
          variant="primary"
          textVariant="label3"
        >
          help article
        </Link>
        .
      </Text>
    ),
  },
  {
    emoji: '📁',
    body: (
      <Text as="span" variant="label3" color="primary">
        You can request a copy of the personal data we have for your account in
        your{' '}
        <Link href="#" variant="primary" textVariant="label3">
          privacy controls
        </Link>
        . You will need to wait until you receive your file before deleting your
        account.
      </Text>
    ),
  },
]

/** “What happens next” — Figma frame 3579:12121 / list 3579:12122 (numbered rows + dividers). */
type WhatHappensNextRow = {
  title: string
  description: ReactNode
}

const whatHappensNextRows: WhatHappensNextRow[] = [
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
        <Text as="span" variant="label3" color="secondary">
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
          We delete or anonymize your account data and settings. View details in
          our{' '}
        </Text>
        <Link href="#" variant="primary" textVariant="label3" alwaysUnderline>
          Privacy Policy.
        </Link>
      </>
    ),
  },
]

type DeletionFlowPage =
  | 'delete-account'
  | 'blocked-subscription'
  | 'blocked-wallet'

type PrototypePage =
  | DeletionFlowPage
  | 'sign-in'

export function DeleteAccountPrototype() {
  const [prototypePage, setPrototypePage] =
    useState<PrototypePage>('delete-account')
  const [lastDeletionPrototype, setLastDeletionPrototype] =
    useState<DeletionFlowPage>('delete-account')
  const [accountDeletionScheduled, setAccountDeletionScheduled] =
    useState(false)
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('')
  const deleteConfirmModal = useModalStore({ defaultOpen: false })

  useEffect(() => {
    setAccountDeletionScheduled(false)
  }, [prototypePage])

  return (
    <Box
      display="flex"
      flexDirection="column"
      height="screen"
      width="full"
      backgroundColor="primary"
    >
      <Modal
        store={deleteConfirmModal}
        backdrop={<ModalScrimBackdrop />}
        className={cx(
          modalShellChromeClassName,
          'top-[max(2rem,min(15vh,120px))] w-[min(100%,36rem)] max-w-[calc(100vw-2rem)] sm:w-[600px]',
        )}
      >
        <Box
          display="block"
          width="full"
          elevation="3"
          borderRadius="xl"
          backgroundColor="primary"
          overflow="hidden"
        >
          <VStack gap="0" alignItems="stretch" width="full">
            <HStack
              width="full"
              justifyContent="flex-end"
              alignItems="center"
              spacingTop="2"
              spacingEnd="2"
            >
              <Button
                type="button"
                aria-label="Close"
                variant="tertiary"
                size="md"
                className="shrink-0"
                onClick={() => {
                  setDeleteConfirmInput('')
                  deleteConfirmModal.hide()
                }}
              >
                <Text
                  as="span"
                  aria-hidden
                  style={{ fontSize: '1.25rem', lineHeight: 1 }}
                >
                  ✕
                </Text>
              </Button>
            </HStack>

            <VStack
              gap="6"
              alignItems="stretch"
              spacingHorizontal="9"
              spacingBottom="8"
              spacingTop="0"
            >
              <Text as="h2" variant="title3" color="primary" width="full">
                Confirm deletion
              </Text>

              <VStack gap="3" alignItems="stretch" width="full">
                <Text as="p" variant="label3" color="primary">
                  {'You\u2019re about to delete the account with the username '}
                  <Text
                    as="span"
                    variant="label3/emphasized"
                    color="primary"
                  >
                    {MODAL_ACCOUNT_USERNAME}
                  </Text>
                  {
                    '. To complete your request, type this email or username in the provided field.'
                  }
                </Text>

                <Input
                  width="full"
                  size="md"
                  value={deleteConfirmInput}
                  onChange={(e) => setDeleteConfirmInput(e.target.value)}
                  placeholder="Enter the email or username for this account"
                  aria-label="Enter the email or username for this account"
                />
              </VStack>
            </VStack>

            <HStack
              width="full"
              gap="4"
              alignItems="center"
              justifyContent="flex-end"
              flexWrap="wrap"
              spacingHorizontal="14"
              spacingBottom="14"
              spacingTop="0"
            >
              <Button
                type="button"
                variant="tertiary"
                size="md"
                className="shrink-0"
                onClick={() => {
                  setDeleteConfirmInput('')
                  deleteConfirmModal.hide()
                }}
                style={{ borderRadius: '9999px' }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="md"
                className="shrink-0"
                disabled={
                  deleteConfirmInput.trim().toLowerCase() !==
                  MODAL_ACCOUNT_USERNAME.toLowerCase()
                }
                onClick={() => {
                  setAccountDeletionScheduled(true)
                  setDeleteConfirmInput('')
                  deleteConfirmModal.hide()
                }}
                style={{ borderRadius: '9999px' }}
              >
                Yes, delete this account
              </Button>
            </HStack>
          </VStack>
        </Box>
      </Modal>

      {!accountDeletionScheduled ? (
      <Box
        as="aside"
        display="block"
        width="full"
        flexShrink="0"
        backgroundColor="secondary"
        borderBottomWidth="thin"
        borderBottomColor="secondary"
        spacingVertical="4"
        spacingHorizontal="8"
      >
        <Box
          display="grid"
          width="full"
          className="grid-cols-12 gap-[24px]"
          style={{ marginLeft: 'auto', marginRight: 'auto', maxWidth: '80rem' }}
        >
          <VStack
            gap="4"
            alignItems="stretch"
            justifyContent="flex-start"
            width="full"
            className="col-span-full min-w-0 md:col-span-8 md:col-start-3"
          >
            <Text
              variant="title1/emphasized"
              color="secondary"
              style={{ fontSize: '24px', lineHeight: '28px' }}
            >
              Privacy Controls
            </Text>
            <Divider variant="muted" width="full" />
            <HStack
              gap="3"
              alignItems="center"
              justifyContent="flex-start"
              flexWrap="wrap"
              width="full"
            >
              {prototypePage !== 'sign-in' ? (
                <SegmentedControl
                  key={`deletion-flow-${prototypePage}`}
                  label="Deletion flow prototype"
                  textVariant="label2"
                  value={prototypePage}
                  options={[
                    {
                      label: 'Request deletion',
                      value: 'delete-account',
                    },
                    {
                      label: 'Blocked · subscription',
                      value: 'blocked-subscription',
                    },
                    {
                      label: 'Soft-block wallet',
                      value: 'blocked-wallet',
                    },
                  ]}
                  onChange={(value) => {
                    const v = value as DeletionFlowPage
                    setLastDeletionPrototype(v)
                    setPrototypePage(v)
                    setAccountDeletionScheduled(false)
                  }}
                />
              ) : null}
              <SegmentedControl
                key={`view-shell-${prototypePage}`}
                label="Prototype view"
                textVariant="label2"
                value={prototypePage === 'sign-in' ? 'sign-in' : 'page'}
                options={[
                  {
                    label: 'Web',
                    value: 'page',
                    startIcon: Desktop,
                  },
                  {
                    label: 'Mobile',
                    value: 'sign-in',
                    startIcon: MobilePhone,
                  },
                ]}
                onChange={(value) => {
                  if (value === 'sign-in') {
                    setPrototypePage('sign-in')
                  } else {
                    setPrototypePage(lastDeletionPrototype)
                  }
                  setAccountDeletionScheduled(false)
                }}
              />
            </HStack>
          </VStack>
        </Box>
      </Box>
      ) : null}

      {prototypePage !== 'sign-in' ? (
        <UniversalHeader accountEmail={MODAL_ACCOUNT_USERNAME} userInitials="J" />
      ) : null}

      <Box
        as="main"
        display="block"
        flexGrow="1"
        width="full"
        backgroundColor="primary"
        spacingHorizontal="8"
        spacingBottom="16"
        spacingTop="8"
        style={{ marginLeft: 'auto', marginRight: 'auto', maxWidth: '80rem' }}
      >
        <Box
          display="grid"
          width="full"
          className="grid-cols-12 gap-[24px]"
        >
          <Box
            display="block"
            width="full"
            className={
              prototypePage === 'sign-in'
                ? 'col-span-full min-w-0'
                : 'col-span-full min-w-0 md:col-span-8 md:col-start-3'
            }
          >
        {prototypePage === 'sign-in' ? (
          <SignInMarketingSplit />
        ) : accountDeletionScheduled ? (
          prototypePage === 'delete-account' ? (
            <AccountDeletionBlockedBySubscriptionFinal />
          ) : (
            <AccountDeletionScheduledConfirmation />
          )
        ) : (
        <>
        <Button
          type="button"
          variant="tertiary"
          size="sm"
          onClick={() => setAccountDeletionScheduled(false)}
        >
          <HStack
            gap="2"
            alignItems="center"
            justifyContent="flex-start"
          >
            <Text
              as="span"
              color="primary"
              aria-hidden
              style={{ fontSize: '1.25rem', lineHeight: 1 }}
            >
              ←
            </Text>
            <Text
              variant="ui5"
              color="primary"
              style={{ fontWeight: 600, letterSpacing: 0 }}
            >
              Back to Privacy controls
            </Text>
          </HStack>
        </Button>

        <Text
          as="h1"
          variant="headline1/emphasized"
          color="primary"
          spacingTop="8"
          width="full"
          style={{ fontSize: '40px', lineHeight: '44px' }}
        >
          Request deletion of your Yahoo account data
        </Text>
        <Text as="p" variant="label3" color="primary" spacingTop="4">
          Deleting your account is permanent. Review this information before you
          continue.
        </Text>

        <Box display="block" width="full" spacingTop="8">
          <Text
            as="h2"
            variant="title1/emphasized"
            color="primary"
            spacingBottom="6"
            style={{ fontSize: '24px', lineHeight: '28px' }}
          >
            Before you continue
          </Text>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="stretch"
            width="full"
            spacing="3"
          >
            {prototypePage === 'blocked-subscription' ? (
              <Box display="block" width="full" spacingBottom="6">
                <SubscriptionBlockedBanner />
              </Box>
            ) : null}
            {prototypePage === 'blocked-wallet' ? (
              <Box display="block" width="full" spacingBottom="6">
                <WalletSoftBlockBanner />
              </Box>
            ) : null}
            {(() => {
            const visibleChecklistItems = checklistItems.filter(
              (_, index) => {
                if (prototypePage === 'delete-account') return true
                if (prototypePage === 'blocked-wallet') return index >= 2
                return index > 0
              },
            )
            const topChecklistItems = visibleChecklistItems.slice(0, 2)
            const bottomChecklistItems = visibleChecklistItems.slice(2)
            const showChecklistDivider = visibleChecklistItems.length >= 2

            const renderChecklistRow = (
              item: (typeof checklistItems)[number],
              globalIndex: number,
            ) => (
              <Box
                as="li"
                key={`${item.emoji}-${globalIndex}`}
                display="flex"
                flexDirection="row"
                alignItems="center"
                spacingStart={
                  globalIndex === 0 && prototypePage === 'delete-account'
                    ? '0'
                    : '2'
                }
                style={{ minHeight: '5rem', columnGap: '2.75rem' }}
              >
                <Box
                  display="flex"
                  flexDirection="row"
                  alignItems="center"
                  justifyContent="center"
                  className="shrink-0"
                >
                  <Text
                    as="span"
                    color="primary"
                    aria-hidden
                    style={{ fontSize: '2rem', lineHeight: 1 }}
                  >
                    {item.emoji}
                  </Text>
                </Box>
                <Box display="block" flexGrow="1" width="full">
                  {item.body}
                </Box>
              </Box>
            )

            return (
              <Box
                as="ul"
                display="flex"
                flexDirection="column"
                rowGap="3"
                alignItems="stretch"
                width="full"
                style={{ listStyle: 'none', margin: 0, padding: 0 }}
              >
                {topChecklistItems.map((item, index) =>
                  renderChecklistRow(item, index),
                )}
                {showChecklistDivider ? (
                  <Box
                    as="li"
                    display="block"
                    width="full"
                    style={{ listStyle: 'none' }}
                  >
                    <Divider variant="muted" width="full" />
                  </Box>
                ) : null}
                {bottomChecklistItems.map((item, index) =>
                  renderChecklistRow(item, index + topChecklistItems.length),
                )}
              </Box>
            )
          })()}
          </Box>
        </Box>

        <VStack
          spacingTop="14"
          width="full"
          gap="6"
          alignItems="stretch"
          justifyContent="flex-start"
        >
          <Text
            as="h2"
            variant="title1/emphasized"
            color="primary"
            textAlign="start"
            width="full"
            style={{ fontSize: '24px', lineHeight: '28px' }}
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
            spacingVertical="6"
          >
            <VStack
              gap="6"
              alignItems="stretch"
              justifyContent="flex-start"
              width="full"
            >
              {whatHappensNextRows.map((row, index) => (
                <Box key={row.title} display="block" width="full">
                  <VStack
                    gap="2"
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
                        variant="headline1"
                        color="primary"
                        className="shrink-0 whitespace-nowrap"
                        style={{ fontSize: '20px', lineHeight: '24px' }}
                      >
                        {index + 1}.
                      </Text>
                      <Text
                        variant="headline1"
                        color="primary"
                        style={{
                          flex: '1 1 auto',
                          minWidth: 0,
                          fontSize: '20px',
                          lineHeight: '24px',
                        }}
                      >
                        {row.title}
                      </Text>
                    </HStack>
                    <Box
                      display="block"
                      width="full"
                      spacingStart="2"
                    >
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

        <HStack
          width="full"
          justifyContent="center"
          alignItems="center"
          spacingTop="20"
        >
          <Button
            type="button"
            variant="contrast-high"
            size="lg"
            width="full"
            disabled={prototypePage === 'blocked-subscription'}
            title={
              prototypePage === 'blocked-subscription'
                ? 'Resolve your subscription before you can delete your account.'
                : undefined
            }
            onClick={() => {
              setDeleteConfirmInput('')
              deleteConfirmModal.show()
            }}
            style={{ maxWidth: '25rem', borderRadius: '9999px' }}
          >
            Delete account
          </Button>
        </HStack>

        </>
        )}
          </Box>
        </Box>
      </Box>

      <Box
        as="footer"
        display="block"
        width="full"
        backgroundColor="secondary"
        spacingVertical="6"
        spacingHorizontal="8"
        borderTopWidth="thin"
        borderTopColor="secondary"
      >
        <Box
          display="grid"
          width="full"
          className="grid-cols-12 gap-[24px]"
        >
          <HStack
            width="full"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            columnGap="4"
            rowGap="4"
            className="col-span-full min-w-0"
          >
          <HStack
            gap="5"
            alignItems="center"
            justifyContent="flex-start"
            flexWrap="wrap"
          >
            <HStack gap="1" alignItems="center" flexWrap="wrap">
              <Link href="#" variant="secondary" textVariant="ui5">
                Terms
              </Link>
              <Text as="span" variant="ui5" color="secondary">
                {' '}
                and{' '}
              </Text>
              <Link href="#" variant="secondary" textVariant="ui5">
                Privacy Policy
              </Link>
            </HStack>
            <HStack gap="1" alignItems="center" justifyContent="flex-start">
              <Link href="#" variant="secondary" textVariant="ui5">
                Your Privacy Choices
              </Link>
              <Text
                as="span"
                color="info"
                aria-hidden
                style={{ fontSize: '0.875rem', lineHeight: 1 }}
              >
                🔒
              </Text>
            </HStack>
            <Link href="#" variant="secondary" textVariant="ui5">
              CA Privacy Notice
            </Link>
          </HStack>
          <HStack gap="2" alignItems="center" justifyContent="flex-end">
            <Link href="#" variant="secondary" textVariant="ui5">
              Help
            </Link>
            <Text
              as="span"
              color="secondary"
              aria-hidden
              style={{ fontSize: '1rem', lineHeight: 1 }}
            >
              ❓
            </Text>
          </HStack>
        </HStack>
        </Box>
      </Box>
    </Box>
  )
}

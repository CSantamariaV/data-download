import { useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  Divider,
  HStack,
  Input,
  Text,
  VStack,
} from '@yahoo/uds'
import { ArrowLeft } from '@yahoo/uds-icons'
import { Modal, useModalStore } from '@yahoo/uds/experimental/client'
import { cx } from '@yahoo/uds'
import { UniversalHeader } from './UniversalHeader'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../modalPresentation'
import {
  beforeYouContinueRows,
  ChecklistSection,
  DELETE_CTA_COLOR,
  DeleteAccountPageTitle,
  MODAL_ACCOUNT_USERNAME,
  niceToHaveRows,
  PageFooter,
  WhatHappensNextSection,
} from './delete-account/shared'

/**
 * Account deletion request page — Figma node 3621:23197
 * (A02 - Delete Account - Mail Account Flow).
 */
export function DeleteAccountMailFlowPage() {
  const [acknowledged, setAcknowledged] = useState(false)
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('')
  const deleteConfirmModal = useModalStore({ defaultOpen: false })

  return (
    <Box
      display="flex"
      flexDirection="column"
      flexGrow="1"
      width="full"
      backgroundColor="primary"
      className="min-h-0"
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
            >
              <Text as="h2" variant="title4" color="primary" width="full">
                Confirm deletion
              </Text>

              <VStack gap="3" alignItems="stretch" width="full">
                <Text as="p" variant="label4" color="primary">
                  {'You\u2019re about to delete the account with the username '}
                  <Text
                    as="span"
                    variant="label4/emphasized"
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

            <VStack
              gap="10"
              alignItems="stretch"
              justifyContent="flex-start"
              width="full"
            >
              <VStack
                gap="10"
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
                <ChecklistSection
                  rows={beforeYouContinueRows.slice(0, 2)}
                />
              </VStack>

              <Divider variant="muted" width="full" />

              <VStack
                gap="10"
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

            <Box display="block" width="full" spacingTop="12">
              <Checkbox
                size="md"
                variant="primary"
                required
                checked={acknowledged}
                onChange={(event) => setAcknowledged(event.target.checked)}
                label={
                  <Text
                    as="span"
                    color="primary"
                    style={{ fontSize: '20px', lineHeight: '20px' }}
                  >
                    I don&apos;t have any active subscriptions or funds in my
                    Fantasy Wallet
                    <Text
                      as="span"
                      color="primary"
                      style={{ fontSize: '20px', lineHeight: '20px' }}
                    >
                      *
                    </Text>
                  </Text>
                }
              />
            </Box>

            <HStack
              width="full"
              justifyContent="center"
              alignItems="center"
              spacingTop="10"
            >
              <Button
                type="button"
                variant={acknowledged ? 'primary' : 'secondary'}
                size="lg"
                className="shrink-0"
                disabled={!acknowledged}
                onClick={() => {
                  setDeleteConfirmInput('')
                  deleteConfirmModal.show()
                }}
                slotProps={{
                  content: {
                    style: {
                      fontWeight: 600,
                      fontSize: '18px',
                      ...(acknowledged ? { color: '#ffffff' } : {}),
                    },
                  },
                }}
                style={{
                  borderRadius: '9999px',
                  minWidth: '28rem',
                  minHeight: '3.5rem',
                  ...(acknowledged
                    ? {
                        backgroundColor: DELETE_CTA_COLOR,
                        borderColor: DELETE_CTA_COLOR,
                      }
                    : {}),
                }}
              >
                Delete account
              </Button>
            </HStack>
          </Box>
        </Box>
      </Box>

      <PageFooter />
    </Box>
  )
}

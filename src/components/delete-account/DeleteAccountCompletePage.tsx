import { useState } from 'react'
import {
  Box,
  Button,
  HStack,
  Input,
  Text,
  VStack,
} from '@yahoo/uds'
import { ArrowLeft } from '@yahoo/uds-icons'
import { Modal, useModalStore } from '@yahoo/uds/experimental/client'
import { cx } from '@yahoo/uds'
import { UniversalHeader } from '../UniversalHeader'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../../modalPresentation'
import type { DeletionFlowPage } from '../../prototypes/DeletionFlowPrototype'
import {
  ChecklistSection,
  DeleteAccountButton,
  DeleteAccountPageTitle,
  MODAL_ACCOUNT_USERNAME,
  niceToHaveRows,
  PageFooter,
  WhatHappensNextSection,
} from './shared'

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
                  <Text as="span" variant="label4/emphasized" color="primary">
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
              onClick={() => onNavigate('privacy-controls')}
              className="shrink-0"
            >
              Back to Privacy Controls
            </Button>

            <DeleteAccountPageTitle />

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

            <DeleteAccountButton
              onClick={() => {
                setDeleteConfirmInput('')
                deleteConfirmModal.show()
              }}
            />
          </Box>
        </Box>
      </Box>

      <PageFooter />
    </Box>
  )
}

import { useState } from 'react'
import {
  Box,
  Button,
  HStack,
  Text,
  VStack,
} from '@yahoo/uds'
import { ArrowLeft } from '@yahoo/uds-icons'
import { Modal, useModalStore } from '@yahoo/uds/experimental/client'
import { cx } from '@yahoo/uds'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../../modalPresentation'
import { DeleteAccountConfirmPanel } from './DeleteAccountConfirmPanel'
import {
  ChecklistSection,
  DeleteAccountButton,
  DeleteAccountPageTitle,
  niceToHaveRows,
  WhatHappensNextSection,
} from './shared'

type DeleteAccountRequestContentProps = {
  showBackButton?: boolean
  onBack?: () => void
  /** Inline confirm step in the parent surface (no nested dialog). */
  confirmInSameSurface?: boolean
}

type RequestStep = 'request' | 'confirm'

/**
 * A02 body — delete request checklist, what happens next, CTA, and confirm step.
 */
export function DeleteAccountRequestContent({
  showBackButton = false,
  onBack,
  confirmInSameSurface = false,
}: DeleteAccountRequestContentProps) {
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('')
  const [step, setStep] = useState<RequestStep>('request')
  const deleteConfirmModal = useModalStore({ defaultOpen: false })

  const resetConfirmInput = () => {
    setDeleteConfirmInput('')
  }

  const resetConfirmModal = () => {
    resetConfirmInput()
    deleteConfirmModal.hide()
  }

  const openConfirm = () => {
    resetConfirmInput()
    if (confirmInSameSurface) {
      setStep('confirm')
      return
    }
    deleteConfirmModal.show()
  }

  const cancelConfirm = () => {
    resetConfirmInput()
    if (confirmInSameSurface) {
      setStep('request')
      return
    }
    deleteConfirmModal.hide()
  }

  const completeConfirm = () => {
    resetConfirmInput()
    if (confirmInSameSurface) {
      setStep('request')
      return
    }
    deleteConfirmModal.hide()
  }

  if (confirmInSameSurface && step === 'confirm') {
    return (
      <DeleteAccountConfirmPanel
        deleteConfirmInput={deleteConfirmInput}
        onDeleteConfirmInputChange={setDeleteConfirmInput}
        onCancel={cancelConfirm}
        onConfirm={completeConfirm}
      />
    )
  }

  return (
    <>
      {!confirmInSameSurface ? (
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
                  onClick={resetConfirmModal}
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

              <Box
                display="block"
                width="full"
                spacingHorizontal="9"
                spacingBottom="14"
              >
                <DeleteAccountConfirmPanel
                  deleteConfirmInput={deleteConfirmInput}
                  onDeleteConfirmInputChange={setDeleteConfirmInput}
                  onCancel={cancelConfirm}
                  onConfirm={completeConfirm}
                />
              </Box>
            </VStack>
          </Box>
        </Modal>
      ) : null}

      <VStack
        gap="6"
        alignItems="stretch"
        justifyContent="flex-start"
        width="full"
      >
        {showBackButton && onBack ? (
          <Button
            type="button"
            variant="tertiary"
            size="sm"
            startIcon={ArrowLeft}
            onClick={onBack}
            className="shrink-0"
          >
            Back to Privacy Controls
          </Button>
        ) : null}

        <DeleteAccountPageTitle />

        <VStack
          gap="6"
          alignItems="stretch"
          justifyContent="flex-start"
          width="full"
        >
          <Text as="h2" variant="title2/emphasized" color="primary" width="full">
            Before you continue
          </Text>
          <ChecklistSection rows={niceToHaveRows} />
        </VStack>

        <Box display="block" width="full" spacingTop="16">
          <WhatHappensNextSection />
        </Box>

        <DeleteAccountButton onClick={openConfirm} />
      </VStack>
    </>
  )
}

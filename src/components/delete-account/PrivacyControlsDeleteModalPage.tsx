import { useState } from 'react'
import { Box, Button, HStack, Text, VStack } from '@yahoo/uds'
import { Modal, useModalStore } from '@yahoo/uds/experimental/client'
import { cx } from '@yahoo/uds'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../../modalPresentation'
import { DeleteAccountRequestContent } from './DeleteAccountRequestContent'
import { PrivacyControlsPage } from './PrivacyControlsPage'

/**
 * A01 with A02 — delete request opens in a dialog over Privacy Controls (Layer 1).
 */
export function PrivacyControlsDeleteModalPage() {
  const deleteRequestModal = useModalStore({ defaultOpen: true })
  const [requestContentKey, setRequestContentKey] = useState(0)

  const closeDeleteRequestModal = () => {
    deleteRequestModal.hide()
    setRequestContentKey((key) => key + 1)
  }

  const openDeleteRequestModal = () => {
    setRequestContentKey((key) => key + 1)
    deleteRequestModal.show()
  }

  return (
    <Box
      display="flex"
      flexDirection="column"
      flexGrow="1"
      width="full"
      className="min-h-0"
    >
      <Modal
        store={deleteRequestModal}
        backdrop={<ModalScrimBackdrop />}
        className={cx(
          modalShellChromeClassName,
          'top-[max(1.5rem,min(6vh,64px))] w-[min(100%,54.25rem)] max-w-[calc(100vw-2rem)]',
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
                aria-label="Close delete request"
                variant="tertiary"
                size="md"
                className="shrink-0"
                onClick={closeDeleteRequestModal}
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
              spacingHorizontal="8"
              spacingBottom="8"
              className="max-h-[min(85vh,52rem)] overflow-y-auto"
            >
              <DeleteAccountRequestContent
                key={requestContentKey}
                confirmInSameSurface
              />
            </Box>
          </VStack>
        </Box>
      </Modal>

      <PrivacyControlsPage
        onNavigate={() => {}}
        onDeleteAccountClick={openDeleteRequestModal}
      />
    </Box>
  )
}

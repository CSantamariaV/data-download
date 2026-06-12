import { Button, HStack, Input, Text, VStack } from '@yahoo/uds'
import { MODAL_ACCOUNT_USERNAME } from './shared'

type DeleteAccountConfirmPanelProps = {
  deleteConfirmInput: string
  onDeleteConfirmInputChange: (value: string) => void
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteAccountConfirmPanel({
  deleteConfirmInput,
  onDeleteConfirmInputChange,
  onCancel,
  onConfirm,
}: DeleteAccountConfirmPanelProps) {
  const isConfirmEnabled =
    deleteConfirmInput.trim().toLowerCase() ===
    MODAL_ACCOUNT_USERNAME.toLowerCase()

  return (
    <VStack gap="6" alignItems="stretch" width="full">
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
          onChange={(e) => onDeleteConfirmInputChange(e.target.value)}
          placeholder="Enter the email or username for this account"
          aria-label="Enter the email or username for this account"
        />
      </VStack>

      <HStack
        width="full"
        gap="4"
        alignItems="center"
        justifyContent="flex-end"
        flexWrap="wrap"
      >
        <Button
          type="button"
          variant="tertiary"
          size="md"
          className="shrink-0"
          onClick={onCancel}
          style={{ borderRadius: '9999px' }}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          size="md"
          className="shrink-0"
          disabled={!isConfirmEnabled}
          onClick={onConfirm}
          style={{ borderRadius: '9999px' }}
        >
          Yes, delete this account
        </Button>
      </HStack>
    </VStack>
  )
}

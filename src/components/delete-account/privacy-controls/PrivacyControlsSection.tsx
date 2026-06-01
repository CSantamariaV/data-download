import type { ReactNode } from 'react'
import { Box, HStack, Icon, Text, VStack } from '@yahoo/uds'
import { AddQuestion } from '@yahoo/uds-icons'

type PrivacyControlsSectionProps = {
  title: string
  children: ReactNode
  showHelpIcon?: boolean
}

export function PrivacyControlsSection({
  title,
  children,
  showHelpIcon = true,
}: PrivacyControlsSectionProps) {
  return (
    <VStack
      gap="6"
      alignItems="stretch"
      justifyContent="flex-start"
      width="full"
    >
      <HStack
        gap="2"
        alignItems="center"
        justifyContent="flex-start"
        width="full"
      >
        <Text as="h2" variant="title2/emphasized" color="primary">
          {title}
        </Text>
        {showHelpIcon ? (
          <Icon
            size="sm"
            variant="outline"
            name={AddQuestion}
            color="secondary"
            aria-label={`More information about ${title}`}
            className="shrink-0"
          />
        ) : null}
      </HStack>

      <Box
        display="block"
        width="full"
        borderWidth="thin"
        borderColor="secondary"
        borderRadius="md"
        overflow="hidden"
        spacingHorizontal="6"
      >
        {children}
      </Box>
    </VStack>
  )
}

import type { ReactNode } from 'react'
import type { SvgIcon } from '@yahoo/uds-icons/types'
import {
  Badge,
  Box,
  HStack,
  Icon,
  Pressable,
  Text,
  VStack,
} from '@yahoo/uds'
import { ChevronRight } from '@yahoo/uds-icons'

export type PrivacyToggleStatus = 'on' | 'off'

type PrivacyControlsCardProps = {
  icon: SvgIcon
  title: string
  description: ReactNode
  status?: PrivacyToggleStatus
  showChevron?: boolean
  onClick?: () => void
  isLast?: boolean
}

export function PrivacyControlsCard({
  icon,
  title,
  description,
  status,
  showChevron = false,
  onClick,
  isLast = false,
}: PrivacyControlsCardProps) {
  const isInteractive = Boolean(onClick)
  const rowContent = (
    <HStack
      width="full"
      alignItems="center"
      justifyContent="space-between"
      columnGap="6"
      spacingVertical="6"
    >
      <HStack
        alignItems="center"
        justifyContent="flex-start"
        columnGap="6"
        className="min-w-0 flex-1"
      >
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          backgroundColor="secondary"
          borderRadius="full"
          className="size-16 shrink-0"
        >
          <Icon size="lg" variant="outline" name={icon} color="primary" />
        </Box>
        <VStack
          gap="0.5"
          alignItems="flex-start"
          justifyContent="flex-start"
          className="min-w-0 flex-1"
        >
          <Text variant="headline1" color="primary">
            {title}
          </Text>
          <Text variant="label2" color="secondary">
            {description}
          </Text>
        </VStack>
      </HStack>

      <HStack
        alignItems="center"
        justifyContent="flex-end"
        columnGap="6"
        className="shrink-0"
      >
        {status ? (
          <Badge
            size="sm"
            variant={status === 'on' ? 'positive-secondary' : 'secondary'}
            className="shrink-0"
          >
            {status === 'on' ? 'On' : 'Off'}
          </Badge>
        ) : null}
        {showChevron ? (
          <Icon
            size="sm"
            variant="fill"
            name={ChevronRight}
            color="primary"
            className="shrink-0"
            aria-hidden
          />
        ) : null}
      </HStack>
    </HStack>
  )

  return (
    <Box
      display="block"
      width="full"
      borderBottomWidth={isLast ? 'none' : 'thin'}
      borderBottomColor="secondary"
    >
      {isInteractive ? (
        <Pressable
          type="button"
          display="block"
          width="full"
          onClick={onClick}
          className="w-full text-left transition-colors hover:bg-secondary focus-visible:bg-secondary"
        >
          {rowContent}
        </Pressable>
      ) : (
        rowContent
      )}
    </Box>
  )
}

type PrivacyActivityRowProps = {
  title: string
  onClick?: () => void
  isLast?: boolean
}

export function PrivacyActivityRow({
  title,
  onClick,
  isLast = false,
}: PrivacyActivityRowProps) {
  const rowContent = (
    <HStack
      width="full"
      alignItems="center"
      justifyContent="space-between"
      spacingVertical="3"
      className="min-h-[3.375rem]"
    >
      <Text variant="label1" color="primary">
        {title}
      </Text>
      <Icon
        size="sm"
        variant="fill"
        name={ChevronRight}
        color="primary"
        className="shrink-0"
        aria-hidden
      />
    </HStack>
  )

  return (
    <Box
      display="block"
      width="full"
      borderBottomWidth={isLast ? 'none' : 'thin'}
      borderBottomColor="secondary"
    >
      {onClick ? (
        <Pressable
          type="button"
          display="block"
          width="full"
          onClick={onClick}
          className="w-full text-left transition-colors hover:bg-secondary focus-visible:bg-secondary"
        >
          {rowContent}
        </Pressable>
      ) : (
        rowContent
      )}
    </Box>
  )
}

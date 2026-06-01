import {
  AvatarText,
  Box,
  HStack,
  Icon,
  IconButton,
  Link,
  Pressable,
  Text,
} from '@yahoo/uds'
import {
  ChevronUp,
  Envelope,
  MagnifyingGlass,
  Microphone,
  SettingsAlt,
} from '@yahoo/uds-icons'

const NAV_ITEMS = ['News', 'Finance', 'Sports'] as const

export type MailMastheadProps = {
  userInitials?: string
  unreadCount?: string
}

/**
 * Yahoo Mail desktop masthead — Figma node 3617:15179 (1440px layout).
 */
export function MailMasthead({
  userInitials = 'J',
  unreadCount = '99+',
}: MailMastheadProps) {
  return (
    <Box
      as="header"
      display="flex"
      flexDirection="row"
      alignItems="center"
      justifyContent="flex-start"
      width="full"
      backgroundColor="primary"
      spacingHorizontal="16"
      style={{ minHeight: '4rem' }}
    >
      <HStack
        width="full"
        alignItems="center"
        justifyContent="space-between"
        columnGap="16"
      >
        <HStack
          flexGrow="1"
          alignItems="center"
          justifyContent="flex-start"
          columnGap="5"
          className="min-w-0"
        >
          <Link
            href="https://mail.yahoo.com"
            variant="primary"
            className="block shrink-0"
            aria-label="Yahoo Mail home"
          >
            <HStack
              alignItems="center"
              justifyContent="flex-start"
              columnGap="0"
              className="h-5"
            >
              <img
                src="/yahoo-mail-logo-left.svg"
                alt=""
                width={71}
                height={20}
                className="block h-5 w-auto"
              />
              <img
                src="/yahoo-mail-logo-right.svg"
                alt=""
                width={41}
                height={17}
                className="block h-[17px] w-auto"
              />
            </HStack>
          </Link>

          <Box
            display="flex"
            flexDirection="row"
            alignItems="center"
            flexGrow="1"
            backgroundColor="secondary"
            borderRadius="full"
            columnGap="2"
            spacingStart="6"
            className="min-w-0 max-w-[633px]"
            style={{ minHeight: '2.75rem' }}
          >
            <Text
              variant="label2"
              color="primary"
              className="min-w-0 flex-1 truncate"
            >
              Search your mail
            </Text>
            <HStack
              alignItems="center"
              justifyContent="flex-end"
              columnGap="2"
              className="shrink-0"
            >
              <IconButton
                type="button"
                name={SettingsAlt}
                variant="tertiary"
                size="sm"
                aria-label="Search settings"
                className="shrink-0"
              />
              <IconButton
                type="button"
                name={Microphone}
                variant="tertiary"
                size="sm"
                aria-label="Voice search"
                className="shrink-0"
              />
              <Pressable
                type="button"
                aria-label="Search mail"
                display="flex"
                alignItems="center"
                justifyContent="center"
                backgroundColor="brand"
                borderRadius="full"
                spacingHorizontal="7"
                spacingVertical="3"
                className="shrink-0"
              >
                <Icon name={MagnifyingGlass} size="sm" color="on-color" />
              </Pressable>
            </HStack>
          </Box>
        </HStack>

        <HStack
          alignItems="center"
          justifyContent="flex-end"
          columnGap="10"
          className="shrink-0"
        >
          <HStack
            alignItems="center"
            justifyContent="flex-end"
            columnGap="10"
            className="hidden lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Pressable
                key={item}
                type="button"
                display="flex"
                alignItems="center"
                justifyContent="center"
                spacingVertical="1"
                borderRadius="sm"
              >
                <Text variant="label3" color="secondary">
                  {item}
                </Text>
              </Pressable>
            ))}
            <Pressable
              type="button"
              display="flex"
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              columnGap="0.5"
              spacingVertical="1"
              borderRadius="sm"
            >
              <Text variant="label3" color="tertiary">
                More
              </Text>
              <Icon name={ChevronUp} size="xs" color="tertiary" />
            </Pressable>
          </HStack>

          <HStack alignItems="center" justifyContent="flex-end" columnGap="3">
            <Pressable
              type="button"
              aria-label={`Mail, ${unreadCount} unread`}
              display="flex"
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              columnGap="1.5"
              borderRadius="full"
              borderWidth="medium"
              borderColor="brand"
              spacingHorizontal="4"
              style={{ minHeight: '2.5rem' }}
            >
              <Icon name={Envelope} size="sm" color="brand" />
              <Text variant="label3" color="brand">
                {unreadCount}
              </Text>
            </Pressable>

            <Pressable
              type="button"
              aria-label="Account menu"
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius="full"
              className="shrink-0"
            >
              <AvatarText
                initials={userInitials}
                size="sm"
                variant="secondary"
                alt=""
              />
            </Pressable>
          </HStack>
        </HStack>
      </HStack>
    </Box>
  )
}

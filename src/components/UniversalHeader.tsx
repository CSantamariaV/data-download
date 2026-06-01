import {
  AvatarText,
  Box,
  Button,
  HStack,
  IconButton,
  Link,
  Menu,
  Pressable,
  Text,
  VStack,
} from '@yahoo/uds'
import {
  AccountSwitchAlt,
  AppSwitcher,
  Emails,
  Help,
  LogOut,
  NotificationBell,
} from '@yahoo/uds-icons'

export type UniversalHeaderProps = {
  /** Initials shown on the signed-in avatar (Universal header, no property). */
  userInitials?: string
  /** Shown in the account menu summary — no subscription/property chip is rendered. */
  accountEmail?: string
}

/**
 * Universal masthead: Yahoo logo, Mail, Apps, Notifications, and signed-in account menu.
 * “No property, signed in” = standard utilities without a Plus/property chip beside the avatar.
 */
export function UniversalHeader({
  userInitials = 'J',
  accountEmail = 'janedoe123@yahoo.com',
}: UniversalHeaderProps) {
  return (
    <Box
      as="header"
      display="flex"
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      width="full"
      backgroundColor="primary"
      borderBottomWidth="thin"
      borderBottomColor="secondary"
      spacingHorizontal="6"
      spacingVertical="4"
      style={{ minHeight: '4rem' }}
    >
      <Link
        href="https://www.yahoo.com"
        variant="primary"
        className="block shrink-0"
      >
        <img
          src="/yahoo-logo.svg"
          alt="Yahoo"
          width={231}
          height={64}
          style={{ display: 'block' }}
        />
      </Link>

      <HStack
        gap="2"
        alignItems="center"
        justifyContent="flex-end"
        flexWrap="nowrap"
        className="min-w-0 shrink-0 overflow-x-auto"
      >
        <IconButton
          type="button"
          name={Emails}
          variant="tertiary"
          size="md"
          aria-label="Mail"
          className="shrink-0"
        />
        <IconButton
          type="button"
          name={AppSwitcher}
          variant="tertiary"
          size="md"
          aria-label="Yahoo apps"
          className="shrink-0"
        />
        <IconButton
          type="button"
          name={NotificationBell}
          variant="tertiary"
          size="md"
          aria-label="Notifications"
          className="shrink-0"
        />

        <Menu.Provider placement="bottom-end">
          <Menu.Trigger asChild>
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
          </Menu.Trigger>
          <Menu.Content className="min-w-[280px]">
            <VStack
              gap="3"
              alignItems="stretch"
              justifyContent="flex-start"
              spacingHorizontal="4"
              spacingVertical="4"
            >
              <VStack
                gap="1"
                alignItems="flex-start"
                justifyContent="flex-start"
              >
                <Text variant="title4" color="primary">
                  Account
                </Text>
                <Text variant="label3" color="muted">
                  {accountEmail}
                </Text>
              </VStack>
              <Button variant="secondary" size="sm" width="full">
                Manage your account
              </Button>
            </VStack>
            <Menu.Item startIcon={Help}>Help</Menu.Item>
            <Menu.Item startIcon={AccountSwitchAlt}>
              Add or switch account
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item startIcon={LogOut}>Sign out</Menu.Item>
          </Menu.Content>
        </Menu.Provider>
      </HStack>
    </Box>
  )
}

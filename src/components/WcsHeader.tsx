import { AvatarText, Box, Link, Pressable } from '@yahoo/uds'

export type WcsHeaderProps = {
  userInitials?: string
}

/**
 * WCS chrome masthead — Figma node 3688:9177 (Yahoo logo + signed-in avatar only).
 */
export function WcsHeader({ userInitials = 'J' }: WcsHeaderProps) {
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
      spacingHorizontal="14"
      spacingVertical="3"
      style={{ minHeight: '4rem' }}
    >
      <Link
        href="https://www.yahoo.com"
        variant="primary"
        className="block shrink-0"
        aria-label="Yahoo home"
      >
        <img
          src="/yahoo-logo.svg"
          alt="Yahoo"
          width={143}
          height={40}
          className="block h-10 w-auto"
        />
      </Link>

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
    </Box>
  )
}

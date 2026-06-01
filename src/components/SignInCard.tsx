import {
  Box,
  Button,
  cx,
  HStack,
  Input,
  Link,
  Text,
  VStack,
} from '@yahoo/uds'
import {
  Modal,
  ModalDismiss,
  ModalHeader,
  useModalStore,
} from '@yahoo/uds/experimental/client'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../modalPresentation'

/**
 * Yahoo-style sign-in step: centered card, logo wordmark, single identifier field, primary “Next”,
 * recovery and sign-up links. Built with UDS layout and form components.
 */
export function SignInCard() {
  const noticeModal = useModalStore({ defaultOpen: true })

  return (
    <>
      <Modal
        store={noticeModal}
        backdrop={<ModalScrimBackdrop />}
        className={cx(
          modalShellChromeClassName,
          'top-[max(2rem,min(20vh,9rem))] z-50 mx-auto h-fit w-[min(100%,30rem)] max-w-[calc(100vw-2rem)]',
        )}
      >
        <Box
          display="block"
          width="full"
          elevation="3"
          borderRadius="lg"
          backgroundColor="primary"
          overflow="hidden"
          spacing="8"
          style={{ marginLeft: 'auto', marginRight: 'auto' }}
        >
          <VStack gap="4" alignItems="stretch" justifyContent="flex-start">
            <ModalHeader handleClose={() => noticeModal.hide()}>
              Account deletion pending
            </ModalHeader>
            <Text variant="label3" color="primary">
              Signing in will cancel your delete account request and reinstate your
              account. You can keep using Yahoo as you did before.
            </Text>
            <ModalDismiss render={<Button width="full" size="md" />}>
              Continue to sign in
            </ModalDismiss>
          </VStack>
        </Box>
      </Modal>

      <Box
        display="flex"
        height="screen"
        width="full"
        alignItems="center"
        justifyContent="center"
        backgroundColor="secondary"
        spacing="6"
      >
        <Box
          display="block"
          backgroundColor="primary"
          borderRadius="lg"
          elevation="2"
          width="full"
          spacing="8"
          style={{ maxWidth: '30rem' }}
        >
          <VStack gap="6" alignItems="stretch">
            <VStack gap="3" alignItems="center">
              <Text
                as="h1"
                variant="display2"
                color="accent"
                style={{ letterSpacing: '-0.02em' }}
              >
                yahoo!
              </Text>
              <Text as="h2" variant="title1" color="primary">
                Sign in
              </Text>
              <Text variant="label3" color="muted" textAlign="center">
                Enter your Yahoo username, email or mobile number to get started.
              </Text>
            </VStack>

            <Input
              label="Username, email or mobile"
              name="userId"
              type="text"
              autoComplete="username"
              width="full"
            />

            <VStack gap="3" alignItems="stretch">
              <Button type="submit" width="full" size="lg">
                Next
              </Button>
              <HStack gap="2" justifyContent="center">
                <Link href="#" variant="primary" textVariant="ui3">
                  Forgot username?
                </Link>
              </HStack>
            </VStack>

            <Box spacingTop="2">
              <Text variant="label3" color="muted" textAlign="center">
                New to Yahoo?{' '}
                <Link href="#" variant="primary" textVariant="ui3">
                  Create an account
                </Link>
              </Text>
            </Box>

            <HStack
              gap="3"
              justifyContent="center"
              flexWrap="wrap"
              spacingTop="4"
            >
              <Link href="#" variant="secondary" textVariant="ui4">
                Terms
              </Link>
              <Text variant="ui4" color="muted">
                ·
              </Text>
              <Link href="#" variant="secondary" textVariant="ui4">
                Privacy
              </Link>
            </HStack>
          </VStack>
        </Box>
      </Box>
    </>
  )
}

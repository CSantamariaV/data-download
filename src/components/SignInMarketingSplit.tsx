import { useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  cx,
  HStack,
  Icon,
  Image,
  Input,
  Link,
  Text,
  VStack,
} from '@yahoo/uds'
import { Error as ErrorOutlineIcon } from '@yahoo/uds-icons'
import { Modal, useModalStore } from '@yahoo/uds/experimental/client'
import {
  ModalScrimBackdrop,
  modalShellChromeClassName,
} from '../modalPresentation'

/**
 * Split Yahoo sign-in marketing layout + card (prototype match for classic sign-in shell).
 */
export function SignInMarketingSplit() {
  const [staySignedIn, setStaySignedIn] = useState(true)
  const cancelDeletionModal = useModalStore({ defaultOpen: false })

  return (
    <>
      <Modal
        store={cancelDeletionModal}
        backdrop={<ModalScrimBackdrop />}
        className={cx(
          modalShellChromeClassName,
          'top-[max(2rem,min(15vh,120px))] w-[min(100%,24rem)] max-w-[calc(100vw-2rem)] sm:w-[min(100%,26rem)]',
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
          <VStack
            gap="8"
            alignItems="stretch"
            justifyContent="flex-start"
            spacingHorizontal="10"
            spacingTop="10"
            spacingBottom="10"
            width="full"
          >
            <Box display="flex" width="full" alignItems="flex-start" justifyContent="flex-start">
              <Icon
                name={ErrorOutlineIcon}
                size="lg"
                variant="outline"
                color="primary"
                className="shrink-0"
              />
            </Box>

            <VStack
              gap="4"
              alignItems="flex-start"
              justifyContent="flex-start"
              width="full"
            >
              <Text as="h2" variant="title3" color="primary" width="full">
                Cancel deletion request?
              </Text>
              <Text variant="label3" color="primary" width="full">
                Signing in now will cancel your pending request to delete this
                account. Confirm you want to continue.
              </Text>
            </VStack>

            <Button
              type="button"
              variant="brand"
              size="md"
              width="full"
              onClick={() => cancelDeletionModal.hide()}
              style={{ borderRadius: '9999px' }}
            >
              Cancel request
            </Button>
          </VStack>
        </Box>
      </Modal>

    <Box
      display="grid"
      width="full"
      className="grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 items-center"
    >
      <VStack
        gap="6"
        alignItems="flex-start"
        justifyContent="center"
        width="full"
      >
        <Text
          as="h1"
          variant="title1/emphasized"
          color="primary"
          width="full"
        >
          Yahoo makes it easy to enjoy what matters most in your world.
        </Text>
        <Text variant="label3" color="secondary" width="full">
          Best in class Yahoo Mail, breaking local, national and global news,
          finance, sports, music, movies and more. You get more out of the web,
          you get more out of life.
        </Text>
      </VStack>

      <Box
        display="flex"
        width="full"
        justifyContent="center"
        alignItems="flex-start"
      >
        <Box
          display="block"
          width="full"
          elevation="1"
          borderRadius="lg"
          backgroundColor="primary"
          borderWidth="thin"
          borderColor="secondary"
          spacing="10"
          style={{ maxWidth: '30rem' }}
        >
          <VStack gap="6" alignItems="stretch" width="full">
            <VStack gap="3" alignItems="center" width="full">
              <Image
                src="/yahoo-logo.svg"
                alt="Yahoo"
                width={160}
                height={44}
                display="block"
                className="shrink-0"
              />
              <Text as="h2" variant="title1/emphasized" color="primary">
                Sign in
              </Text>
              <Text variant="label3" color="muted" textAlign="center">
                using your Yahoo account
              </Text>
            </VStack>

            <VStack gap="2" alignItems="stretch" width="full">
              <Text
                as="label"
                htmlFor="sign-in-user-id"
                variant="label3"
                color="secondary"
              >
                Username, email, or mobile
              </Text>
              <Box
                display="block"
                width="full"
                borderBottomWidth="medium"
                borderBottomColor="brand"
                spacingBottom="2"
              >
                <Input
                  id="sign-in-user-id"
                  name="userId"
                  type="text"
                  autoComplete="username"
                  width="full"
                  aria-label="Username, email, or mobile"
                  slotProps={{
                    inputWrapper: {
                      className:
                        '!rounded-none !border-0 !shadow-none !bg-transparent !ring-0 focus-within:!ring-0 focus-within:!ring-offset-0',
                    },
                    input: {
                      className: '!px-0',
                    },
                  }}
                />
              </Box>
            </VStack>

            <Button
              type="button"
              width="full"
              size="md"
              variant="brand"
              style={{ borderRadius: '9999px' }}
              onClick={() => cancelDeletionModal.show()}
            >
              Next
            </Button>

            <HStack
              width="full"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              columnGap="4"
              rowGap="3"
            >
              <Checkbox
                variant="primary"
                checked={staySignedIn}
                onChange={(e) => setStaySignedIn(e.target.checked)}
                label="Stay signed in"
              />
              <Link href="#" variant="primary" textVariant="ui3" className="shrink-0">
                Forgot username?
              </Link>
            </HStack>

            <Button
              type="button"
              variant="brand-secondary"
              size="lg"
              width="full"
              style={{ borderRadius: '9999px' }}
            >
              Create an account
            </Button>

            <HStack
              gap="3"
              alignItems="center"
              justifyContent="center"
              width="full"
            >
              <Box
                display="block"
                flexGrow="1"
                borderTopWidth="thin"
                borderColor="secondary"
                style={{ minWidth: '1rem' }}
              />
              <Text variant="ui4" color="muted">
                or
              </Text>
              <Box
                display="block"
                flexGrow="1"
                borderTopWidth="thin"
                borderColor="secondary"
                style={{ minWidth: '1rem' }}
              />
            </HStack>

            <Button
              type="button"
              variant="secondary"
              size="lg"
              width="full"
              style={{ borderRadius: '9999px' }}
            >
              <HStack
                gap="3"
                alignItems="center"
                justifyContent="center"
                width="full"
              >
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  backgroundColor="secondary"
                  borderRadius="full"
                  className="shrink-0"
                  style={{ width: '1.5rem', height: '1.5rem' }}
                  aria-hidden
                >
                  <Text variant="label3" color="primary">
                    G
                  </Text>
                </Box>
                <Text variant="label3" color="primary">
                  Sign in with Google
                </Text>
              </HStack>
            </Button>
          </VStack>
        </Box>
      </Box>
    </Box>
    </>
  )
}

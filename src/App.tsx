import { Box, Text, VStack } from '@yahoo/uds'
import { SegmentedControl } from '@yahoo/uds/experimental/client'
import {
  DeletionFlowPrototype,
  deletionFlowPageOptions,
  useDeletionFlowPageState,
  type DeletionFlowPage,
} from './prototypes/DeletionFlowPrototype'

export function App() {
  const [deletionPage, setDeletionPage] = useDeletionFlowPageState()

  return (
    <Box
      display="flex"
      flexDirection="column"
      height="screen"
      width="full"
      backgroundColor="primary"
    >
      <Box
        as="aside"
        display="block"
        width="full"
        flexShrink="0"
        backgroundColor="secondary"
        borderBottomWidth="thin"
        borderBottomColor="secondary"
        spacingVertical="4"
        spacingHorizontal="8"
      >
        <Box display="block" width="full" className="mx-auto max-w-[90rem]">
          <Text
            variant="title1/emphasized"
            color="secondary"
            spacingBottom="4"
          >
            Deletion flow prototype
          </Text>
          <VStack
            gap="4"
            alignItems="stretch"
            justifyContent="flex-start"
            width="full"
          >
            <SegmentedControl
              label="Page"
              textVariant="label2"
              value={deletionPage}
              options={[...deletionFlowPageOptions]}
              onChange={(value) =>
                setDeletionPage(value as DeletionFlowPage)
              }
            />
          </VStack>
        </Box>
      </Box>

      <Box
        display="flex"
        flexDirection="column"
        flexGrow="1"
        width="full"
        className="min-h-0"
      >
        <DeletionFlowPrototype
          page={deletionPage}
          onNavigate={setDeletionPage}
        />
      </Box>
    </Box>
  )
}

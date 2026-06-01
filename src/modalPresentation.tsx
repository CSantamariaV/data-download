import { forwardRef } from 'react'
import { Scrim, cx, type ScrimProps } from '@yahoo/uds'

/**
 * UDS experimental Modal wraps content in a padded primary surface; merge this into
 * Modal `className` so only the inner rounded card remains visible.
 */
export const modalShellChromeClassName = cx(
  '!bg-transparent !p-0 !shadow-none !drop-shadow-none !rounded-none border-0 !overflow-visible',
)

/**
 * Token-based dimming behind modal dialogs. Use as `backdrop={<ModalScrimBackdrop />}`.
 * Forwards ref and props for Ariakit Dialog.
 */
export const ModalScrimBackdrop = forwardRef<HTMLDivElement, ScrimProps>(
  function ModalScrimBackdrop({ className, ...rest }, ref) {
    return (
      <Scrim
        ref={ref}
        animateOpacity
        position="fixed"
        className={className}
        {...rest}
      />
    )
  },
)
ModalScrimBackdrop.displayName = 'ModalScrimBackdrop'

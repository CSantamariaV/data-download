import type { UniversalTokensConfig } from '@yahoo/uds';
import type { UDSBottomSheetConfigContextType, UDSBreakpointsConfigContextType, UDSConfigContextType, UDSPopoverConfigContextType, UDSToastConfigContextType, UDSTooltipConfigContextType } from '@yahoo/uds/runtime';

export const config: UniversalTokensConfig = {

    fonts: {
      sans: 'yahoo-product-sans', // Primary font
      'sans-alt': 'centra-no2', // Secondary font
      serif: 'gelica', // Tertiary font
      mono: 'roboto-mono', // Monospace font
    },
  "avatar": {
    "defaults": {
      "size": "md",
      "variant": "primary"
    },
    "variables": {
      "icon/variant/primary/root": {
        "backgroundColor": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "icon/variant/secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "sm",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "image/variant/primary/root": {
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        }
      },
      "image/variant/secondary/root": {
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/2xl/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/2xl/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "20",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "title3",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "20",
            "valueType": "alias"
          }
        }
      },
      "size/2xs/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "xs",
            "valueType": "alias"
          }
        }
      },
      "size/2xs/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "legal1",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        }
      },
      "size/3xl/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/3xl/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "24",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "title3",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "24",
            "valueType": "alias"
          }
        }
      },
      "size/lg/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/lg/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "12",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "title4",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "12",
            "valueType": "alias"
          }
        }
      },
      "size/md/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "10",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "headline1",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "10",
            "valueType": "alias"
          }
        }
      },
      "size/sm/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "7",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "caption1",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "7",
            "valueType": "alias"
          }
        }
      },
      "size/xl/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/xl/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "16",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "title3",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "16",
            "valueType": "alias"
          }
        }
      },
      "size/xs/icon": {
        "iconSize": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/xs/root": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "6",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "caption2",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "6",
            "valueType": "alias"
          }
        }
      },
      "text/variant/primary/root": {
        "backgroundColor": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "text/variant/secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "sm",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "badge": {
    "defaults": {
      "size": "md",
      "variant": "primary"
    },
    "variables": {
      "size/lg/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/lg/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "size/md/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "size/sm/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "size/xs/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/xs/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "0.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "info-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "info-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/info/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/positive-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/positive-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/positive/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/positive/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "positive",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "warning",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "banner": {
    "defaults": {
      "size": "default",
      "variant": "primary"
    },
    "variables": {
      "size/default/close": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/default/description": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "size/default/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {
        "bannerInnerShadow": {
          "rest": {
            "type": "bannerInnerShadowOptions",
            "value": "subtle",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "lg",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        }
      },
      "size/default/title": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3/emphasized",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "info-secondary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        }
      },
      "variant/info/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "info-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/info/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/success-secondary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/success-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/success-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/success-secondary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/success/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/success/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          }
        }
      },
      "variant/success/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/success/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "bottomSheet": {
    "defaults": {
      "variant": "default"
    },
    "variables": {
      "variant/default/handleIndicator": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        }
      },
      "variant/default/header": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "headline1",
            "valueType": "alias"
          }
        }
      },
      "variant/default/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "spectrumColors",
            "value": "gray-3",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "lg",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "bottomMargin": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "horizontalMargin": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "breakpoints": {
    "2xl": {
      "type": "px",
      "value": 1536
    },
    "lg": {
      "type": "px",
      "value": 1024
    },
    "md": {
      "type": "px",
      "value": 768
    },
    "sm": {
      "type": "px",
      "value": 640
    },
    "xl": {
      "type": "px",
      "value": 1280
    }
  },
  "button": {
    "defaults": {
      "size": "md",
      "variant": "primary"
    },
    "variables": {
      "size/lg/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/lg/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "4.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "size/md/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "size/sm/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "size/xs/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "xs",
            "valueType": "alias"
          }
        }
      },
      "size/xs/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "2.5",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "red-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "up",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-tertiary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-tertiary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "red-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-secondary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "up",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-tertiary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/brand-tertiary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/brand/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/contrast-high/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/contrast-high/root": {
        "backgroundColor": {
          "disabled": {
            "type": "spectrumColors",
            "value": "carbon-12",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-12",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-15",
            "valueType": "alias"
          },
          "rest": {
            "type": "spectrumColors",
            "value": "carbon-12",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "spectrumColors",
            "value": "carbon-12",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-12",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-15",
            "valueType": "alias"
          },
          "rest": {
            "type": "spectrumColors",
            "value": "carbon-12",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/contrast-low/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/contrast-low/root": {
        "backgroundColor": {
          "disabled": {
            "type": "spectrumColors",
            "value": "carbon-0",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "spectrumColors",
            "value": "carbon-0",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/contrast-medium/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/contrast-medium/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        }
      },
      "variant/info-secondary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "blue-1",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "blue-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/info-tertiary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        }
      },
      "variant/info-tertiary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "blue-1",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "blue-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/info/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/positive-secondary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/positive-secondary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/positive-tertiary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/positive-tertiary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "green-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "green-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "up",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/positive/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/positive/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "positive",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "positive",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "positive",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "positive",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-14",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-15",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-14",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-15",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-secondary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "orange-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-tertiary/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning-tertiary/root": {
        "backgroundColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "orange-1",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "orange-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/icon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/root": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "warning",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "warning",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "warning",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "warning",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "disabled": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "disabled": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "opacity": {
          "disabled": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        },
        "scaleEffect": {
          "hover": {
            "type": "scaleEffects",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "scaleEffects",
            "value": "down",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "md",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "checkbox": {
    "defaults": {
      "size": "md",
      "variant": "primary"
    },
    "variables": {
      "size/md/checkbox": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "sm",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          }
        }
      },
      "size/sm/checkbox": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "sm",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "4.5",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "4.5",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui4",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/checked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/checked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/checked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/indeterminate/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/indeterminate/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/indeterminate/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/unchecked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/unchecked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/unchecked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/checked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-10",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/checked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/checked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/indeterminate/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-10",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/indeterminate/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/indeterminate/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/unchecked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/unchecked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/unchecked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/checked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-10",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/checked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/checked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/indeterminate/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-10",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/indeterminate/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/indeterminate/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/unchecked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/unchecked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/unchecked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/checked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/checked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/checked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/indeterminate/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/indeterminate/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/indeterminate/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/unchecked/checkbox": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "disabled": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "disabled": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/unchecked/checkboxIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/unchecked/root": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "chip": {
    "defaults": {
      "size": "md",
      "variant": "primary"
    },
    "variables": {
      "dismissible/variant/brand-secondary/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/brand-secondary/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/brand/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/brand/root": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/primary/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/primary/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/secondary/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "dismissible/variant/secondary/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-4",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-4",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "link/variant/brand-secondary/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "link/variant/brand-secondary/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "link/variant/brand/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "link/variant/brand/root": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "link/variant/primary/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "link/variant/primary/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "link/variant/secondary/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "link/variant/secondary/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-4",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-4",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "size/md/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "size/sm/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand-secondary/active/off/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand-secondary/active/off/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand-secondary/active/on/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand-secondary/active/on/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand/active/off/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand/active/off/root": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand/active/on/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/brand/active/on/root": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/primary/active/off/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/primary/active/off/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-5",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/primary/active/on/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/primary/active/on/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/secondary/active/off/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/secondary/active/off/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-4",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-4",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "accent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "lg-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/secondary/active/on/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "toggle/variant/secondary/active/on/root": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "carbon-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "colorMode": {
    "dark": {
      "palette": {
        "background": {
          "accent": {
            "hue": "carbon",
            "step": "4"
          },
          "alert": {
            "hue": "red",
            "step": "7"
          },
          "alert-secondary": {
            "hue": "red",
            "step": "3"
          },
          "brand": {
            "hue": "purple",
            "step": "8"
          },
          "brand-secondary": {
            "hue": "purple",
            "step": "1"
          },
          "info": {
            "hue": "blue",
            "step": "5"
          },
          "info-secondary": {
            "hue": "blue",
            "step": "3"
          },
          "positive": {
            "hue": "green",
            "step": "5"
          },
          "positive-secondary": {
            "hue": "green",
            "step": "1"
          },
          "primary": {
            "hue": "carbon",
            "step": "2"
          },
          "secondary": {
            "hue": "carbon",
            "step": "3"
          },
          "warning": {
            "hue": "orange",
            "step": "5"
          },
          "warning-secondary": {
            "hue": "orange",
            "step": "3"
          }
        },
        "foreground": {
          "accent": {
            "hue": "carbon",
            "step": "7"
          },
          "alert": {
            "hue": "red",
            "step": "10"
          },
          "alert-secondary": {
            "hue": "red",
            "step": "11"
          },
          "brand": {
            "hue": "purple",
            "step": "9"
          },
          "brand-secondary": {
            "hue": "purple",
            "step": "10"
          },
          "info": {
            "hue": "blue",
            "step": "8"
          },
          "info-secondary": {
            "hue": "blue",
            "step": "12"
          },
          "muted": {
            "hue": "gray",
            "step": "8"
          },
          "on-color": {
            "hue": "carbon",
            "step": "15"
          },
          "positive": {
            "hue": "green",
            "step": "9"
          },
          "positive-secondary": {
            "hue": "green",
            "step": "8"
          },
          "primary": {
            "hue": "carbon",
            "step": "13"
          },
          "secondary": {
            "hue": "carbon",
            "step": "10"
          },
          "tertiary": {
            "hue": "gray",
            "step": "9"
          },
          "warning": {
            "hue": "orange",
            "step": "8"
          },
          "warning-secondary": {
            "hue": "orange",
            "step": "12"
          }
        },
        "line": {
          "accent": {
            "hue": "carbon",
            "step": "6"
          },
          "alert": {
            "hue": "red",
            "step": "10"
          },
          "alert-secondary": {
            "hue": "red",
            "step": "11"
          },
          "brand": {
            "hue": "purple",
            "step": "9"
          },
          "brand-secondary": {
            "hue": "purple",
            "step": "10"
          },
          "info": {
            "hue": "blue",
            "step": "6"
          },
          "info-secondary": {
            "hue": "blue",
            "step": "6"
          },
          "muted": {
            "hue": "carbon",
            "step": "5"
          },
          "positive": {
            "hue": "green",
            "step": "9"
          },
          "positive-secondary": {
            "hue": "green",
            "step": "8"
          },
          "primary": {
            "hue": "gray",
            "step": "12"
          },
          "secondary": {
            "hue": "gray",
            "step": "9"
          },
          "tertiary": {
            "hue": "gray",
            "step": "7"
          },
          "warning": {
            "hue": "orange",
            "step": "8"
          },
          "warning-secondary": {
            "hue": "orange",
            "step": "12"
          }
        },
        "shadow": {
          "primary": {
            "hue": "carbon",
            "step": "0"
          },
          "secondary": {
            "hue": "purple",
            "step": "9"
          }
        }
      },
      "spectrum": {
        "blue": {
          "0": {
            "rgb": {
              "b": 38,
              "g": 10,
              "r": 0,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 57,
              "g": 14,
              "r": 0,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 75,
              "g": 19,
              "r": 0,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 102,
              "g": 29,
              "r": 0,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 129,
              "g": 44,
              "r": 0,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 156,
              "g": 63,
              "r": 0,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 183,
              "g": 87,
              "r": 0,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 210,
              "g": 116,
              "r": 0,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 236,
              "g": 148,
              "r": 17,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 255,
              "g": 169,
              "r": 18,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 255,
              "g": 192,
              "r": 99,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 255,
              "g": 203,
              "r": 125,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 250,
              "g": 210,
              "r": 150,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 252,
              "g": 224,
              "r": 182,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 252,
              "g": 237,
              "r": 213,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 252,
              "g": 247,
              "r": 240,
              "type": "rgb"
            }
          }
        },
        "brown": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 23,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 1,
              "g": 31,
              "r": 52,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 2,
              "g": 40,
              "r": 66,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 5,
              "g": 58,
              "r": 95,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 10,
              "g": 75,
              "r": 123,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 19,
              "g": 92,
              "r": 148,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 31,
              "g": 108,
              "r": 168,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 46,
              "g": 123,
              "r": 186,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 66,
              "g": 138,
              "r": 200,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 80,
              "g": 150,
              "r": 209,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 103,
              "g": 165,
              "r": 219,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 122,
              "g": 176,
              "r": 224,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 148,
              "g": 190,
              "r": 229,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 180,
              "g": 210,
              "r": 239,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 212,
              "g": 230,
              "r": 248,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 242,
              "g": 249,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "carbon": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 0,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 10,
              "g": 10,
              "r": 10,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 20,
              "g": 20,
              "r": 20,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 31,
              "g": 31,
              "r": 31,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 41,
              "g": 41,
              "r": 41,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 50,
              "g": 50,
              "r": 50,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 68,
              "g": 68,
              "r": 68,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 90,
              "g": 90,
              "r": 90,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 117,
              "g": 117,
              "r": 117,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 142,
              "g": 142,
              "r": 142,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 176,
              "g": 176,
              "r": 176,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 205,
              "g": 205,
              "r": 205,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 227,
              "g": 227,
              "r": 227,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 245,
              "g": 245,
              "r": 245,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 251,
              "g": 251,
              "r": 252,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "citron": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 35,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 39,
              "r": 42,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 46,
              "r": 49,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 58,
              "r": 61,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 0,
              "g": 76,
              "r": 78,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 0,
              "g": 99,
              "r": 101,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 0,
              "g": 125,
              "r": 128,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 0,
              "g": 153,
              "r": 153,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 188,
              "r": 184,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 212,
              "r": 205,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 23,
              "g": 231,
              "r": 222,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 87,
              "g": 244,
              "r": 235,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 116,
              "g": 243,
              "r": 237,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 158,
              "g": 249,
              "r": 243,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 193,
              "g": 253,
              "r": 249,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 238,
              "g": 255,
              "r": 254,
              "type": "rgb"
            }
          }
        },
        "cyan": {
          "0": {
            "rgb": {
              "b": 38,
              "g": 22,
              "r": 0,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 54,
              "g": 32,
              "r": 0,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 69,
              "g": 42,
              "r": 1,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 100,
              "g": 65,
              "r": 3,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 130,
              "g": 89,
              "r": 8,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 156,
              "g": 114,
              "r": 15,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 178,
              "g": 138,
              "r": 26,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 197,
              "g": 161,
              "r": 41,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 213,
              "g": 182,
              "r": 60,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 219,
              "g": 192,
              "r": 72,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 232,
              "g": 210,
              "r": 100,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 242,
              "g": 227,
              "r": 124,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 250,
              "g": 239,
              "r": 145,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 249,
              "g": 244,
              "r": 179,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 253,
              "g": 251,
              "r": 212,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 242,
              "type": "rgb"
            }
          }
        },
        "gray": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 0,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 24,
              "g": 21,
              "r": 16,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 40,
              "g": 34,
              "r": 29,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 49,
              "g": 42,
              "r": 35,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 63,
              "g": 54,
              "r": 44,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 86,
              "g": 78,
              "r": 70,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 106,
              "g": 99,
              "r": 91,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 128,
              "g": 119,
              "r": 110,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 147,
              "g": 138,
              "r": 130,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 168,
              "g": 158,
              "r": 151,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 193,
              "g": 185,
              "r": 176,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 210,
              "g": 205,
              "r": 199,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 233,
              "g": 228,
              "r": 224,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 245,
              "g": 243,
              "r": 240,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 250,
              "g": 248,
              "r": 245,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "green": {
          "0": {
            "rgb": {
              "b": 23,
              "g": 33,
              "r": 7,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 29,
              "g": 43,
              "r": 7,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 32,
              "g": 48,
              "r": 8,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 36,
              "g": 55,
              "r": 8,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 44,
              "g": 70,
              "r": 11,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 55,
              "g": 91,
              "r": 14,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 68,
              "g": 118,
              "r": 18,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 83,
              "g": 149,
              "r": 23,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 97,
              "g": 181,
              "r": 29,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 103,
              "g": 197,
              "r": 26,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 115,
              "g": 219,
              "r": 55,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 126,
              "g": 235,
              "r": 91,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 143,
              "g": 242,
              "r": 128,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 169,
              "g": 251,
              "r": 169,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 208,
              "g": 255,
              "r": 213,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 245,
              "g": 255,
              "r": 247,
              "type": "rgb"
            }
          }
        },
        "indigo": {
          "0": {
            "rgb": {
              "b": 38,
              "g": 2,
              "r": 8,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 65,
              "g": 4,
              "r": 13,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 91,
              "g": 5,
              "r": 17,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 117,
              "g": 7,
              "r": 20,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 144,
              "g": 9,
              "r": 22,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 171,
              "g": 13,
              "r": 26,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 187,
              "g": 32,
              "r": 39,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 219,
              "g": 63,
              "r": 60,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 255,
              "g": 94,
              "r": 93,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 242,
              "g": 117,
              "r": 112,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 242,
              "g": 146,
              "r": 135,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 251,
              "g": 175,
              "r": 163,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 255,
              "g": 198,
              "r": 189,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 255,
              "g": 214,
              "r": 211,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 255,
              "g": 233,
              "r": 232,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 255,
              "g": 253,
              "r": 252,
              "type": "rgb"
            }
          }
        },
        "lime": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 38,
              "r": 20,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 51,
              "r": 34,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 63,
              "r": 41,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 83,
              "r": 53,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 2,
              "g": 104,
              "r": 65,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 11,
              "g": 125,
              "r": 79,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 24,
              "g": 145,
              "r": 94,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 40,
              "g": 166,
              "r": 110,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 60,
              "g": 187,
              "r": 127,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 70,
              "g": 199,
              "r": 137,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 90,
              "g": 209,
              "r": 151,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 121,
              "g": 224,
              "r": 168,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 148,
              "g": 237,
              "r": 184,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 186,
              "g": 247,
              "r": 209,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 211,
              "g": 255,
              "r": 226,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 240,
              "g": 255,
              "r": 244,
              "type": "rgb"
            }
          }
        },
        "magenta": {
          "0": {
            "rgb": {
              "b": 44,
              "g": 5,
              "r": 46,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 58,
              "g": 6,
              "r": 63,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 72,
              "g": 8,
              "r": 80,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 86,
              "g": 11,
              "r": 96,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 99,
              "g": 13,
              "r": 113,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 122,
              "g": 23,
              "r": 138,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 148,
              "g": 38,
              "r": 163,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 177,
              "g": 61,
              "r": 188,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 196,
              "g": 87,
              "r": 195,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 205,
              "g": 116,
              "r": 194,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 213,
              "g": 145,
              "r": 198,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 222,
              "g": 172,
              "r": 206,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 230,
              "g": 195,
              "r": 217,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 238,
              "g": 215,
              "r": 228,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 247,
              "g": 231,
              "r": 239,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 255,
              "g": 244,
              "r": 249,
              "type": "rgb"
            }
          }
        },
        "mint": {
          "0": {
            "rgb": {
              "b": 25,
              "g": 31,
              "r": 0,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 34,
              "g": 41,
              "r": 0,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 41,
              "g": 49,
              "r": 0,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 52,
              "g": 62,
              "r": 0,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 64,
              "g": 81,
              "r": 0,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 77,
              "g": 106,
              "r": 0,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 89,
              "g": 130,
              "r": 29,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 104,
              "g": 150,
              "r": 33,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 116,
              "g": 171,
              "r": 39,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 129,
              "g": 194,
              "r": 72,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 153,
              "g": 212,
              "r": 106,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 182,
              "g": 222,
              "r": 149,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 204,
              "g": 232,
              "r": 181,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 224,
              "g": 244,
              "r": 209,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 237,
              "g": 252,
              "r": 227,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 248,
              "g": 255,
              "r": 242,
              "type": "rgb"
            }
          }
        },
        "nude": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 20,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 33,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 46,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 67,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 18,
              "g": 20,
              "r": 89,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 42,
              "g": 46,
              "r": 110,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 66,
              "g": 73,
              "r": 132,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 90,
              "g": 99,
              "r": 154,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 112,
              "g": 124,
              "r": 175,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 121,
              "g": 136,
              "r": 188,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 131,
              "g": 147,
              "r": 200,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 149,
              "g": 169,
              "r": 222,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 170,
              "g": 189,
              "r": 230,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 191,
              "g": 208,
              "r": 239,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 210,
              "g": 224,
              "r": 247,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 229,
              "g": 240,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "orange": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 15,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 17,
              "r": 46,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 19,
              "r": 54,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 23,
              "r": 67,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 0,
              "g": 28,
              "r": 86,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 0,
              "g": 34,
              "r": 111,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 0,
              "g": 41,
              "r": 142,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 0,
              "g": 54,
              "r": 177,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 80,
              "r": 229,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 97,
              "r": 253,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 41,
              "g": 123,
              "r": 255,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 77,
              "g": 145,
              "r": 255,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 102,
              "g": 161,
              "r": 255,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 153,
              "g": 192,
              "r": 255,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 204,
              "g": 224,
              "r": 255,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 240,
              "g": 246,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "pink": {
          "0": {
            "rgb": {
              "b": 19,
              "g": 0,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 23,
              "g": 0,
              "r": 48,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 27,
              "g": 0,
              "r": 58,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 34,
              "g": 0,
              "r": 75,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 43,
              "g": 0,
              "r": 96,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 54,
              "g": 0,
              "r": 123,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 67,
              "g": 0,
              "r": 157,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 81,
              "g": 0,
              "r": 194,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 107,
              "g": 0,
              "r": 233,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 128,
              "g": 0,
              "r": 255,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 161,
              "g": 54,
              "r": 255,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 186,
              "g": 101,
              "r": 255,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 211,
              "g": 150,
              "r": 255,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 228,
              "g": 186,
              "r": 255,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 240,
              "g": 212,
              "r": 255,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 247,
              "g": 229,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "purple": {
          "0": {
            "rgb": {
              "b": 38,
              "g": 0,
              "r": 25,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 57,
              "g": 0,
              "r": 34,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 75,
              "g": 0,
              "r": 42,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 102,
              "g": 0,
              "r": 51,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 125,
              "g": 0,
              "r": 57,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 176,
              "g": 21,
              "r": 80,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 210,
              "g": 1,
              "r": 96,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 242,
              "g": 36,
              "r": 108,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 255,
              "g": 89,
              "r": 119,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 255,
              "g": 124,
              "r": 144,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 248,
              "g": 149,
              "r": 165,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 249,
              "g": 174,
              "r": 187,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 251,
              "g": 201,
              "r": 209,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 252,
              "g": 219,
              "r": 225,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 254,
              "g": 232,
              "r": 235,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 255,
              "g": 244,
              "r": 248,
              "type": "rgb"
            }
          }
        },
        "red": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 3,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 3,
              "r": 57,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 3,
              "r": 75,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 1,
              "r": 102,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 0,
              "g": 5,
              "r": 129,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 12,
              "g": 15,
              "r": 156,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 27,
              "g": 28,
              "r": 183,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 47,
              "g": 46,
              "r": 210,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 62,
              "g": 58,
              "r": 232,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 82,
              "g": 77,
              "r": 255,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 109,
              "g": 105,
              "r": 255,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 141,
              "g": 135,
              "r": 255,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 161,
              "g": 155,
              "r": 255,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 188,
              "g": 183,
              "r": 255,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 214,
              "g": 210,
              "r": 254,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 241,
              "g": 240,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "rose": {
          "0": {
            "rgb": {
              "b": 11,
              "g": 4,
              "r": 28,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 15,
              "g": 5,
              "r": 38,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 27,
              "g": 18,
              "r": 50,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 35,
              "g": 22,
              "r": 66,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 44,
              "g": 27,
              "r": 87,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 57,
              "g": 35,
              "r": 113,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 80,
              "g": 49,
              "r": 158,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 96,
              "g": 58,
              "r": 191,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 124,
              "g": 87,
              "r": 214,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 141,
              "g": 108,
              "r": 221,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 159,
              "g": 131,
              "r": 228,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 188,
              "g": 164,
              "r": 245,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 211,
              "g": 193,
              "r": 255,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 226,
              "g": 214,
              "r": 255,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 240,
              "g": 233,
              "r": 255,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 252,
              "g": 251,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "sunset": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 8,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 11,
              "r": 54,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 15,
              "r": 69,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 20,
              "r": 100,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 0,
              "g": 26,
              "r": 130,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 12,
              "g": 40,
              "r": 156,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 31,
              "g": 58,
              "r": 178,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 53,
              "g": 79,
              "r": 197,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 78,
              "g": 101,
              "r": 213,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 90,
              "g": 112,
              "r": 219,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 104,
              "g": 124,
              "r": 225,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 131,
              "g": 147,
              "r": 235,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 158,
              "g": 171,
              "r": 243,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 185,
              "g": 194,
              "r": 249,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 212,
              "g": 218,
              "r": 253,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 238,
              "g": 241,
              "r": 255,
              "type": "rgb"
            }
          }
        },
        "teal": {
          "0": {
            "rgb": {
              "b": 38,
              "g": 35,
              "r": 0,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 43,
              "g": 40,
              "r": 0,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 49,
              "g": 45,
              "r": 0,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 60,
              "g": 56,
              "r": 0,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 76,
              "g": 73,
              "r": 0,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 99,
              "g": 97,
              "r": 0,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 127,
              "g": 126,
              "r": 0,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 159,
              "g": 160,
              "r": 1,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 190,
              "g": 194,
              "r": 15,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 205,
              "g": 211,
              "r": 17,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 222,
              "g": 227,
              "r": 52,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 231,
              "g": 237,
              "r": 99,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 243,
              "g": 249,
              "r": 145,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 251,
              "g": 255,
              "r": 185,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 252,
              "g": 255,
              "r": 216,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 254,
              "g": 255,
              "r": 242,
              "type": "rgb"
            }
          }
        },
        "yellow": {
          "0": {
            "rgb": {
              "b": 0,
              "g": 35,
              "r": 38,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 0,
              "g": 42,
              "r": 48,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 0,
              "g": 49,
              "r": 58,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 0,
              "g": 60,
              "r": 75,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 0,
              "g": 73,
              "r": 96,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 0,
              "g": 91,
              "r": 123,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 0,
              "g": 112,
              "r": 157,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 0,
              "g": 136,
              "r": 194,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 171,
              "r": 233,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 204,
              "r": 255,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 79,
              "g": 220,
              "r": 255,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 102,
              "g": 232,
              "r": 255,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 138,
              "g": 243,
              "r": 255,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 163,
              "g": 249,
              "r": 255,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 197,
              "g": 251,
              "r": 255,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 238,
              "g": 253,
              "r": 255,
              "type": "rgb"
            }
          }
        }
      }
    },
    "light": {
      "palette": {
        "background": {
          "accent": {
            "hue": "carbon",
            "step": "2"
          },
          "alert": {
            "hue": "red",
            "step": "9"
          },
          "alert-secondary": {
            "hue": "red",
            "step": "2"
          },
          "brand": {
            "hue": "purple",
            "step": "9"
          },
          "brand-secondary": {
            "hue": "purple",
            "step": "1"
          },
          "info": {
            "hue": "blue",
            "step": "5"
          },
          "info-secondary": {
            "hue": "blue",
            "step": "1"
          },
          "positive": {
            "hue": "green",
            "step": "5"
          },
          "positive-secondary": {
            "hue": "green",
            "step": "2"
          },
          "primary": {
            "hue": "gray",
            "step": "0"
          },
          "secondary": {
            "hue": "carbon",
            "step": "2"
          },
          "warning": {
            "hue": "orange",
            "step": "5"
          },
          "warning-secondary": {
            "hue": "orange",
            "step": "2"
          }
        },
        "foreground": {
          "accent": {
            "hue": "carbon",
            "step": "7"
          },
          "alert": {
            "hue": "red",
            "step": "10"
          },
          "alert-secondary": {
            "hue": "red",
            "step": "11"
          },
          "brand": {
            "hue": "purple",
            "step": "9"
          },
          "brand-secondary": {
            "hue": "purple",
            "step": "10"
          },
          "info": {
            "hue": "blue",
            "step": "8"
          },
          "info-secondary": {
            "hue": "blue",
            "step": "12"
          },
          "muted": {
            "hue": "gray",
            "step": "8"
          },
          "on-color": {
            "hue": "gray",
            "step": "0"
          },
          "positive": {
            "hue": "green",
            "step": "9"
          },
          "positive-secondary": {
            "hue": "green",
            "step": "12"
          },
          "primary": {
            "hue": "carbon",
            "step": "13"
          },
          "secondary": {
            "hue": "carbon",
            "step": "10"
          },
          "tertiary": {
            "hue": "gray",
            "step": "9"
          },
          "warning": {
            "hue": "orange",
            "step": "8"
          },
          "warning-secondary": {
            "hue": "orange",
            "step": "12"
          }
        },
        "line": {
          "accent": {
            "hue": "carbon",
            "step": "4"
          },
          "alert": {
            "hue": "red",
            "step": "10"
          },
          "alert-secondary": {
            "hue": "red",
            "step": "11"
          },
          "brand": {
            "hue": "purple",
            "step": "9"
          },
          "brand-secondary": {
            "hue": "purple",
            "step": "10"
          },
          "info": {
            "hue": "blue",
            "step": "6"
          },
          "info-secondary": {
            "hue": "blue",
            "step": "6"
          },
          "muted": {
            "hue": "gray",
            "step": "3"
          },
          "positive": {
            "hue": "green",
            "step": "9"
          },
          "positive-secondary": {
            "hue": "green",
            "step": "12"
          },
          "primary": {
            "hue": "gray",
            "step": "12"
          },
          "secondary": {
            "hue": "gray",
            "step": "9"
          },
          "tertiary": {
            "hue": "gray",
            "step": "7"
          },
          "warning": {
            "hue": "orange",
            "step": "8"
          },
          "warning-secondary": {
            "hue": "orange",
            "step": "12"
          }
        },
        "shadow": {
          "primary": {
            "hue": "carbon",
            "step": "12"
          },
          "secondary": {
            "hue": "purple",
            "step": "9"
          }
        }
      },
      "spectrum": {
        "blue": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 250,
              "r": 242,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 255,
              "g": 242,
              "r": 223,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 255,
              "g": 234,
              "r": 202,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 255,
              "g": 218,
              "r": 162,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 255,
              "g": 203,
              "r": 125,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 255,
              "g": 189,
              "r": 89,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 255,
              "g": 169,
              "r": 18,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 255,
              "g": 143,
              "r": 24,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 255,
              "g": 105,
              "r": 15,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 235,
              "g": 99,
              "r": 0,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 222,
              "g": 89,
              "r": 0,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 196,
              "g": 72,
              "r": 0,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 164,
              "g": 55,
              "r": 0,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 126,
              "g": 39,
              "r": 0,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 83,
              "g": 23,
              "r": 0,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 38,
              "g": 10,
              "r": 0,
              "type": "rgb"
            }
          }
        },
        "brown": {
          "0": {
            "rgb": {
              "b": 250,
              "g": 253,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 224,
              "g": 246,
              "r": 255,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 209,
              "g": 236,
              "r": 255,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 191,
              "g": 221,
              "r": 251,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 159,
              "g": 199,
              "r": 237,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 118,
              "g": 170,
              "r": 217,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 79,
              "g": 136,
              "r": 185,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 47,
              "g": 104,
              "r": 151,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 35,
              "g": 90,
              "r": 134,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 25,
              "g": 76,
              "r": 117,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 11,
              "g": 56,
              "r": 91,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 4,
              "g": 42,
              "r": 71,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 1,
              "g": 33,
              "r": 55,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 27,
              "r": 45,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 23,
              "r": 38,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 16,
              "r": 26,
              "type": "rgb"
            }
          }
        },
        "carbon": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 251,
              "g": 251,
              "r": 252,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 245,
              "g": 245,
              "r": 245,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 227,
              "g": 227,
              "r": 227,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 205,
              "g": 205,
              "r": 205,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 176,
              "g": 176,
              "r": 176,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 142,
              "g": 142,
              "r": 142,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 106,
              "g": 106,
              "r": 106,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 90,
              "g": 90,
              "r": 90,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 68,
              "g": 68,
              "r": 68,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 50,
              "g": 50,
              "r": 50,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 41,
              "g": 41,
              "r": 41,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 31,
              "g": 31,
              "r": 31,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 20,
              "g": 20,
              "r": 20,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 10,
              "g": 10,
              "r": 10,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 0,
              "type": "rgb"
            }
          }
        },
        "citron": {
          "0": {
            "rgb": {
              "b": 230,
              "g": 255,
              "r": 253,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 193,
              "g": 253,
              "r": 249,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 158,
              "g": 252,
              "r": 245,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 87,
              "g": 244,
              "r": 235,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 23,
              "g": 231,
              "r": 222,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 0,
              "g": 212,
              "r": 205,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 0,
              "g": 188,
              "r": 184,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 0,
              "g": 159,
              "r": 158,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 122,
              "r": 122,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 113,
              "r": 115,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 0,
              "g": 99,
              "r": 101,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 0,
              "g": 76,
              "r": 78,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 0,
              "g": 58,
              "r": 61,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 46,
              "r": 49,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 39,
              "r": 42,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 35,
              "r": 38,
              "type": "rgb"
            }
          }
        },
        "cyan": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 245,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 223,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 201,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 251,
              "g": 245,
              "r": 161,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 240,
              "g": 229,
              "r": 121,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 223,
              "g": 205,
              "r": 85,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 201,
              "g": 177,
              "r": 54,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 174,
              "g": 146,
              "r": 29,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 142,
              "g": 114,
              "r": 20,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 126,
              "g": 100,
              "r": 19,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 111,
              "g": 86,
              "r": 17,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 86,
              "g": 64,
              "r": 13,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 67,
              "g": 48,
              "r": 10,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 53,
              "g": 37,
              "r": 9,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 44,
              "g": 29,
              "r": 8,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 28,
              "g": 18,
              "r": 4,
              "type": "rgb"
            }
          }
        },
        "gray": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 255,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 250,
              "g": 248,
              "r": 245,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 245,
              "g": 243,
              "r": 240,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 233,
              "g": 228,
              "r": 224,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 210,
              "g": 205,
              "r": 199,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 193,
              "g": 185,
              "r": 176,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 168,
              "g": 158,
              "r": 151,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 147,
              "g": 138,
              "r": 130,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 128,
              "g": 119,
              "r": 110,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 106,
              "g": 99,
              "r": 91,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 86,
              "g": 78,
              "r": 70,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 63,
              "g": 54,
              "r": 44,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 49,
              "g": 42,
              "r": 35,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 40,
              "g": 34,
              "r": 29,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 24,
              "g": 21,
              "r": 16,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 0,
              "type": "rgb"
            }
          }
        },
        "green": {
          "0": {
            "rgb": {
              "b": 244,
              "g": 255,
              "r": 246,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 220,
              "g": 253,
              "r": 225,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 197,
              "g": 250,
              "r": 202,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 162,
              "g": 242,
              "r": 162,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 135,
              "g": 228,
              "r": 126,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 112,
              "g": 196,
              "r": 86,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 89,
              "g": 161,
              "r": 48,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 81,
              "g": 135,
              "r": 0,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 68,
              "g": 122,
              "r": 10,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 59,
              "g": 108,
              "r": 0,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 52,
              "g": 94,
              "r": 4,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 44,
              "g": 77,
              "r": 4,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 35,
              "g": 59,
              "r": 4,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 31,
              "g": 51,
              "r": 4,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 27,
              "g": 43,
              "r": 4,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 21,
              "g": 33,
              "r": 3,
              "type": "rgb"
            }
          }
        },
        "indigo": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 244,
              "r": 242,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 255,
              "g": 230,
              "r": 226,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 255,
              "g": 213,
              "r": 209,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 255,
              "g": 188,
              "r": 184,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 255,
              "g": 160,
              "r": 156,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 255,
              "g": 130,
              "r": 130,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 255,
              "g": 110,
              "r": 109,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 255,
              "g": 94,
              "r": 93,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 227,
              "g": 64,
              "r": 64,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 194,
              "g": 21,
              "r": 32,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 171,
              "g": 13,
              "r": 26,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 144,
              "g": 9,
              "r": 22,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 118,
              "g": 5,
              "r": 18,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 91,
              "g": 3,
              "r": 15,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 65,
              "g": 1,
              "r": 11,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 38,
              "g": 0,
              "r": 6,
              "type": "rgb"
            }
          }
        },
        "lime": {
          "0": {
            "rgb": {
              "b": 245,
              "g": 255,
              "r": 249,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 224,
              "g": 255,
              "r": 237,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 209,
              "g": 255,
              "r": 230,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 190,
              "g": 250,
              "r": 217,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 168,
              "g": 239,
              "r": 202,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 122,
              "g": 222,
              "r": 172,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 70,
              "g": 199,
              "r": 137,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 21,
              "g": 169,
              "r": 101,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 133,
              "r": 75,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 122,
              "r": 70,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 0,
              "g": 107,
              "r": 62,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 0,
              "g": 83,
              "r": 50,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 0,
              "g": 65,
              "r": 40,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 51,
              "r": 33,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 43,
              "r": 28,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 38,
              "r": 26,
              "type": "rgb"
            }
          }
        },
        "magenta": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 235,
              "r": 244,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 251,
              "g": 217,
              "r": 236,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 247,
              "g": 199,
              "r": 229,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 243,
              "g": 182,
              "r": 223,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 240,
              "g": 166,
              "r": 220,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 227,
              "g": 136,
              "r": 212,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 214,
              "g": 109,
              "r": 207,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 199,
              "g": 84,
              "r": 201,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 177,
              "g": 61,
              "r": 188,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 151,
              "g": 46,
              "r": 164,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 126,
              "g": 32,
              "r": 140,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 103,
              "g": 22,
              "r": 116,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 81,
              "g": 13,
              "r": 92,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 60,
              "g": 6,
              "r": 68,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 39,
              "g": 2,
              "r": 44,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 18,
              "g": 0,
              "r": 20,
              "type": "rgb"
            }
          }
        },
        "mint": {
          "0": {
            "rgb": {
              "b": 249,
              "g": 255,
              "r": 245,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 240,
              "g": 252,
              "r": 231,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 232,
              "g": 248,
              "r": 218,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 219,
              "g": 239,
              "r": 201,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 199,
              "g": 224,
              "r": 174,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 172,
              "g": 203,
              "r": 133,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 142,
              "g": 179,
              "r": 88,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 113,
              "g": 151,
              "r": 45,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 88,
              "g": 122,
              "r": 12,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 78,
              "g": 109,
              "r": 1,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 71,
              "g": 96,
              "r": 1,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 57,
              "g": 74,
              "r": 0,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 46,
              "g": 58,
              "r": 0,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 38,
              "g": 47,
              "r": 0,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 33,
              "g": 41,
              "r": 0,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 23,
              "g": 28,
              "r": 0,
              "type": "rgb"
            }
          }
        },
        "nude": {
          "0": {
            "rgb": {
              "b": 245,
              "g": 245,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 221,
              "g": 222,
              "r": 251,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 196,
              "g": 203,
              "r": 248,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 172,
              "g": 185,
              "r": 235,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 149,
              "g": 169,
              "r": 222,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 136,
              "g": 155,
              "r": 202,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 122,
              "g": 139,
              "r": 182,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 106,
              "g": 122,
              "r": 162,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 89,
              "g": 104,
              "r": 142,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 80,
              "g": 93,
              "r": 131,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 71,
              "g": 83,
              "r": 120,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 48,
              "g": 61,
              "r": 100,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 19,
              "g": 34,
              "r": 80,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 14,
              "r": 60,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 9,
              "r": 40,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 4,
              "r": 20,
              "type": "rgb"
            }
          }
        },
        "orange": {
          "0": {
            "rgb": {
              "b": 242,
              "g": 249,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 222,
              "g": 239,
              "r": 255,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 202,
              "g": 229,
              "r": 255,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 167,
              "g": 208,
              "r": 249,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 111,
              "g": 182,
              "r": 252,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 66,
              "g": 158,
              "r": 255,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 21,
              "g": 137,
              "r": 255,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 0,
              "g": 105,
              "r": 226,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 78,
              "r": 204,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 73,
              "r": 191,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 0,
              "g": 64,
              "r": 166,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 0,
              "g": 56,
              "r": 145,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 0,
              "g": 44,
              "r": 115,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 1,
              "g": 37,
              "r": 94,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 26,
              "r": 68,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 15,
              "r": 38,
              "type": "rgb"
            }
          }
        },
        "pink": {
          "0": {
            "rgb": {
              "b": 252,
              "g": 247,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 249,
              "g": 235,
              "r": 255,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 247,
              "g": 216,
              "r": 254,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 231,
              "g": 176,
              "r": 255,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 211,
              "g": 133,
              "r": 255,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 195,
              "g": 85,
              "r": 255,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 161,
              "g": 54,
              "r": 255,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 128,
              "g": 0,
              "r": 255,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 115,
              "g": 0,
              "r": 230,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 118,
              "g": 2,
              "r": 220,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 102,
              "g": 6,
              "r": 178,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 75,
              "g": 0,
              "r": 113,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 58,
              "g": 0,
              "r": 85,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 40,
              "g": 0,
              "r": 56,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 34,
              "g": 0,
              "r": 45,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 16,
              "g": 0,
              "r": 38,
              "type": "rgb"
            }
          }
        },
        "purple": {
          "0": {
            "rgb": {
              "b": 255,
              "g": 244,
              "r": 248,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 255,
              "g": 229,
              "r": 235,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 255,
              "g": 217,
              "r": 225,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 255,
              "g": 207,
              "r": 213,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 255,
              "g": 194,
              "r": 202,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 252,
              "g": 159,
              "r": 176,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 252,
              "g": 126,
              "r": 149,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 255,
              "g": 103,
              "r": 131,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 252,
              "g": 73,
              "r": 124,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 255,
              "g": 46,
              "r": 125,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 210,
              "g": 1,
              "r": 96,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 176,
              "g": 21,
              "r": 80,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 125,
              "g": 0,
              "r": 57,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 103,
              "g": 0,
              "r": 43,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 71,
              "g": 0,
              "r": 29,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 38,
              "g": 0,
              "r": 16,
              "type": "rgb"
            }
          }
        },
        "red": {
          "0": {
            "rgb": {
              "b": 250,
              "g": 250,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 241,
              "g": 240,
              "r": 255,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 232,
              "g": 231,
              "r": 255,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 218,
              "g": 214,
              "r": 255,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 192,
              "g": 187,
              "r": 255,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 159,
              "g": 152,
              "r": 255,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 116,
              "g": 106,
              "r": 253,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 82,
              "g": 77,
              "r": 255,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 23,
              "g": 0,
              "r": 238,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 46,
              "g": 13,
              "r": 211,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 10,
              "g": 0,
              "r": 187,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 4,
              "g": 0,
              "r": 157,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 0,
              "g": 0,
              "r": 127,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 3,
              "r": 98,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 4,
              "r": 68,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 3,
              "r": 38,
              "type": "rgb"
            }
          }
        },
        "rose": {
          "0": {
            "rgb": {
              "b": 250,
              "g": 247,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 243,
              "g": 235,
              "r": 255,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 239,
              "g": 224,
              "r": 255,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 226,
              "g": 209,
              "r": 255,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 213,
              "g": 193,
              "r": 255,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 187,
              "g": 162,
              "r": 250,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 157,
              "g": 126,
              "r": 233,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 124,
              "g": 89,
              "r": 211,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 95,
              "g": 57,
              "r": 189,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 85,
              "g": 52,
              "r": 167,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 75,
              "g": 47,
              "r": 144,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 57,
              "g": 35,
              "r": 113,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 44,
              "g": 27,
              "r": 87,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 35,
              "g": 22,
              "r": 66,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 27,
              "g": 18,
              "r": 50,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 22,
              "g": 15,
              "r": 38,
              "type": "rgb"
            }
          }
        },
        "sunset": {
          "0": {
            "rgb": {
              "b": 238,
              "g": 240,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 218,
              "g": 221,
              "r": 251,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 199,
              "g": 203,
              "r": 247,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 163,
              "g": 170,
              "r": 234,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 130,
              "g": 140,
              "r": 221,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 99,
              "g": 113,
              "r": 209,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 71,
              "g": 89,
              "r": 196,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 46,
              "g": 68,
              "r": 184,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 24,
              "g": 51,
              "r": 171,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 18,
              "g": 44,
              "r": 158,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 12,
              "g": 38,
              "r": 145,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 1,
              "g": 26,
              "r": 124,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 0,
              "g": 22,
              "r": 102,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 18,
              "r": 81,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 13,
              "r": 60,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 8,
              "r": 38,
              "type": "rgb"
            }
          }
        },
        "teal": {
          "0": {
            "rgb": {
              "b": 251,
              "g": 255,
              "r": 242,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 248,
              "g": 255,
              "r": 224,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 248,
              "g": 255,
              "r": 207,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 243,
              "g": 255,
              "r": 177,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 233,
              "g": 247,
              "r": 133,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 220,
              "g": 232,
              "r": 78,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 205,
              "g": 211,
              "r": 17,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 160,
              "g": 160,
              "r": 0,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 130,
              "g": 130,
              "r": 0,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 122,
              "g": 122,
              "r": 0,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 107,
              "g": 110,
              "r": 0,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 86,
              "g": 89,
              "r": 0,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 67,
              "g": 69,
              "r": 0,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 53,
              "g": 54,
              "r": 0,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 44,
              "g": 44,
              "r": 0,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 38,
              "g": 38,
              "r": 0,
              "type": "rgb"
            }
          }
        },
        "yellow": {
          "0": {
            "rgb": {
              "b": 238,
              "g": 253,
              "r": 255,
              "type": "rgb"
            }
          },
          "1": {
            "rgb": {
              "b": 209,
              "g": 250,
              "r": 255,
              "type": "rgb"
            }
          },
          "2": {
            "rgb": {
              "b": 161,
              "g": 246,
              "r": 255,
              "type": "rgb"
            }
          },
          "3": {
            "rgb": {
              "b": 125,
              "g": 242,
              "r": 255,
              "type": "rgb"
            }
          },
          "4": {
            "rgb": {
              "b": 87,
              "g": 233,
              "r": 255,
              "type": "rgb"
            }
          },
          "5": {
            "rgb": {
              "b": 51,
              "g": 211,
              "r": 255,
              "type": "rgb"
            }
          },
          "6": {
            "rgb": {
              "b": 23,
              "g": 185,
              "r": 229,
              "type": "rgb"
            }
          },
          "7": {
            "rgb": {
              "b": 0,
              "g": 117,
              "r": 151,
              "type": "rgb"
            }
          },
          "8": {
            "rgb": {
              "b": 0,
              "g": 90,
              "r": 124,
              "type": "rgb"
            }
          },
          "9": {
            "rgb": {
              "b": 0,
              "g": 67,
              "r": 100,
              "type": "rgb"
            }
          },
          "10": {
            "rgb": {
              "b": 0,
              "g": 57,
              "r": 88,
              "type": "rgb"
            }
          },
          "11": {
            "rgb": {
              "b": 0,
              "g": 47,
              "r": 75,
              "type": "rgb"
            }
          },
          "12": {
            "rgb": {
              "b": 0,
              "g": 34,
              "r": 58,
              "type": "rgb"
            }
          },
          "13": {
            "rgb": {
              "b": 0,
              "g": 25,
              "r": 44,
              "type": "rgb"
            }
          },
          "14": {
            "rgb": {
              "b": 0,
              "g": 17,
              "r": 32,
              "type": "rgb"
            }
          },
          "15": {
            "rgb": {
              "b": 0,
              "g": 11,
              "r": 21,
              "type": "rgb"
            }
          }
        }
      }
    }
  },
  "divider": {
    "defaults": {
      "variant": "primary"
    },
    "variables": {
      "variant/muted/label": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "variant/muted/line": {
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/muted/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/label": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/line": {
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/label": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/line": {
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/label": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/line": {
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "elevation": {
    "0": {
      "dark": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": "none",
        "fallbackBlurredBackgroundValue": {
          "b": "20",
          "g": "20",
          "r": "20",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "20",
          "g": "20",
          "r": "20",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": "none",
        "fallbackBlurredBackgroundValue": {
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      }
    },
    "1": {
      "dark": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "0.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "px",
            "opacity": "6",
            "spread": "0"
          },
          {
            "blur": "1",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "0.5",
            "opacity": "5",
            "spread": "-px"
          },
          {
            "blur": "1.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "4",
            "spread": "-0.5"
          },
          {
            "blur": "1.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "3",
            "spread": "-1"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "27",
          "g": "27",
          "r": "27",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "27",
          "g": "27",
          "r": "27",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "3",
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "0.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "px",
            "opacity": "6",
            "spread": "0"
          },
          {
            "blur": "1",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "0.5",
            "opacity": "5",
            "spread": "-px"
          },
          {
            "blur": "1.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "4",
            "spread": "-0.5"
          },
          {
            "blur": "1.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "3",
            "spread": "-1"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      }
    },
    "2": {
      "dark": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "1.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "0.5",
            "opacity": "5",
            "spread": "-1"
          },
          {
            "blur": "2.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1.5",
            "opacity": "4",
            "spread": "-1"
          },
          {
            "blur": "4",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "2.5",
            "opacity": "4",
            "spread": "-1.5"
          },
          {
            "blur": "5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "3",
            "opacity": "7",
            "spread": "-2"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "32",
          "g": "32",
          "r": "32",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "32",
          "g": "32",
          "r": "32",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "5",
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "1",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "0.5",
            "opacity": "6",
            "spread": "-px"
          },
          {
            "blur": "2",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "5",
            "spread": "-0.5"
          },
          {
            "blur": "2.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1.5",
            "opacity": "4",
            "spread": "-1"
          },
          {
            "blur": "3",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "2",
            "opacity": "5",
            "spread": "-1.5"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      }
    },
    "3": {
      "dark": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "2.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "4",
            "spread": "-1.5"
          },
          {
            "blur": "4.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "2.5",
            "opacity": "4",
            "spread": "-2"
          },
          {
            "blur": "7",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "4",
            "opacity": "5",
            "spread": "-2.5"
          },
          {
            "blur": "9",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "5.5",
            "opacity": "10",
            "spread": "-3"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "39",
          "g": "39",
          "r": "39",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "39",
          "g": "39",
          "r": "39",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "8",
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "2",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1",
            "opacity": "5",
            "spread": "-1"
          },
          {
            "blur": "3.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "2",
            "opacity": "4",
            "spread": "-1.5"
          },
          {
            "blur": "5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "3",
            "opacity": "5",
            "spread": "-2"
          },
          {
            "blur": "6",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "4",
            "opacity": "8",
            "spread": "-2.5"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      }
    },
    "4": {
      "dark": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "3.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1.5",
            "opacity": "3",
            "spread": "-2"
          },
          {
            "blur": "6",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "3.5",
            "opacity": "3",
            "spread": "-3"
          },
          {
            "blur": "9",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "5.5",
            "opacity": "5",
            "spread": "-3.5"
          },
          {
            "blur": "12",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "8",
            "opacity": "14",
            "spread": "-4.5"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "44",
          "g": "44",
          "r": "44",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "44",
          "g": "44",
          "r": "44",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "10",
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "3",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "1.5",
            "opacity": "4",
            "spread": "-2"
          },
          {
            "blur": "5.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "3",
            "opacity": "4",
            "spread": "-2.5"
          },
          {
            "blur": "8",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "4.5",
            "opacity": "5",
            "spread": "-3"
          },
          {
            "blur": "10",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "7",
            "opacity": "12",
            "spread": "-4"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      }
    },
    "5": {
      "dark": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "4.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "2",
            "opacity": "2",
            "spread": "-3"
          },
          {
            "blur": "8",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "4.5",
            "opacity": "3",
            "spread": "-4"
          },
          {
            "blur": "12",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "7",
            "opacity": "6",
            "spread": "-4.5"
          },
          {
            "blur": "16",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "10",
            "opacity": "18",
            "spread": "-5.5"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "51",
          "g": "51",
          "r": "51",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "51",
          "g": "51",
          "r": "51",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "13",
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "backgroundBlurRadius": 0,
        "backgroundFill": {
          "type": "background",
          "value": "primary"
        },
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "borderWidth": "thin",
        "dropShadow": [
          {
            "blur": "4.5",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "2",
            "opacity": "2",
            "spread": "-3"
          },
          {
            "blur": "8",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "4.5",
            "opacity": "3",
            "spread": "-4"
          },
          {
            "blur": "12",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "7",
            "opacity": "6",
            "spread": "-4.5"
          },
          {
            "blur": "16",
            "color": {
              "type": "palette",
              "value": "primary"
            },
            "offsetX": "0",
            "offsetY": "10",
            "opacity": "18",
            "spread": "-5.5"
          }
        ],
        "fallbackBlurredBackgroundValue": {
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgb"
        },
        "finalBackgroundOpacity": "100",
        "finalBackgroundValue": {
          "a": "100",
          "b": "255",
          "g": "255",
          "r": "255",
          "type": "rgba"
        },
        "layerWithBackgroundFill": true,
        "surfaceColor": {
          "opacity": "0",
          "type": "always",
          "value": "always/white"
        }
      }
    }
  },
  "elevationGlobalRamp": {
    "colorMode": {
      "dark": {
        "ambientLight": 13,
        "backgroundBlurRadius": 0,
        "backgroundOpacity": 100,
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "progression": 0,
        "shadowColor": {
          "type": "palette",
          "value": "primary"
        },
        "shadowDistance": 50,
        "shadowOpacity": 50,
        "surfaceColor": {
          "type": "always",
          "value": "always/white"
        }
      },
      "light": {
        "ambientLight": 100,
        "backgroundBlurRadius": 0,
        "backgroundOpacity": 100,
        "borderColor": {
          "type": "line",
          "value": "accent"
        },
        "progression": 70,
        "shadowColor": {
          "type": "palette",
          "value": "primary"
        },
        "shadowDistance": 50,
        "shadowOpacity": 50,
        "surfaceColor": {
          "type": "always",
          "value": "always/white"
        }
      }
    },
    "isAdvancedModeEnabled": false
  },
  "focusRing": {
    "dark": {
      "color": {
        "type": "spectrum",
        "value": {
          "hue": "gray",
          "step": "15"
        }
      },
      "offset": 2,
      "width": 2
    },
    "light": {
      "color": {
        "type": "spectrum",
        "value": {
          "hue": "gray",
          "step": "15"
        }
      },
      "offset": 2,
      "width": 2
    }
  },
  "font": {
    "mono": "roboto-mono",
    "sans": "yahoo-product-sans",
    "sans-alt": "centra-no2",
    "serif": "yahoo-serif-display",
    "serif-alt": "yahoo-serif-text"
  },
  "globalDefaults": {
    "breakpoint": "lg",
    "enableResponsiveType": true
  },
  "iconButton": {
    "defaults": {
      "size": "md",
      "variant": "primary"
    },
    "variables": {
      "size/lg/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/lg/root": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "3.5",
            "valueType": "alias"
          }
        }
      },
      "size/md/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        }
      },
      "size/sm/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "size/xl/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/xl/root": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        }
      },
      "size/xs/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "xs",
            "valueType": "alias"
          }
        }
      },
      "size/xs/root": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "input": {
    "defaults": {
      "size": "md",
      "variant": "default"
    },
    "variables": {
      "size/lg/endIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/lg/helperIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/lg/helperText": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "label4",
            "valueType": "alias"
          }
        }
      },
      "size/lg/input": {
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "6",
            "valueType": "alias"
          }
        }
      },
      "size/lg/inputWrapper": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "invalid": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "3.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "hover": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          },
          "rest": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          }
        }
      },
      "size/lg/label": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui4",
            "valueType": "alias"
          }
        }
      },
      "size/lg/root": {},
      "size/lg/startIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/md/endIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/md/helperIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/md/helperText": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui4",
            "valueType": "alias"
          }
        }
      },
      "size/md/input": {
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "6",
            "valueType": "alias"
          }
        }
      },
      "size/md/inputWrapper": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "invalid": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "3.5",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "hover": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          },
          "rest": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          }
        }
      },
      "size/md/label": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui4",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {},
      "size/md/startIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/endIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/helperIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/helperText": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/input": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/inputPlaceholder": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/inputWrapper": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "readonly": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/label": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/labelRequired": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/empty/root": {},
      "variant/default/value/empty/startIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/endIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/helperIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/helperText": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/input": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/inputPlaceholder": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/inputWrapper": {
        "backgroundColor": {
          "disabled": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "disabled": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "hover": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "spectrumColors",
            "value": "red-11",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "readonly": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/label": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/labelRequired": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/value/filled/root": {},
      "variant/default/value/filled/startIcon": {
        "color": {
          "disabled": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "focus-within": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "invalid": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "invalid&pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "readonly": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "link": {
    "defaults": {
      "textStyle": "title1",
      "variant": "primary"
    },
    "variables": {
      "textStyle/body1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/body1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/caption1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/caption1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/caption2/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "textStyle/caption2/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/display1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "textStyle/display1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/display2/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "textStyle/display2/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/display3/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "textStyle/display3/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/headline1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/headline1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label2/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label2/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label3/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label3/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label4/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "textStyle/label4/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/legal1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/legal1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title2/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title2/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title3/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title3/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title4/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/title4/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui1/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui1/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui2/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui2/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui3/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui3/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui4/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui4/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui5/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui5/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui6/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "textStyle/ui6/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "variant/on-color/iconEnd": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/on-color/iconStart": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        }
      },
      "variant/on-color/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "on-color",
            "valueType": "alias"
          }
        },
        "textDecorationLine": {
          "hover": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "pressed": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "rest": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/iconEnd": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-11",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/iconStart": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-11",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-11",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "textDecorationLine": {
          "hover": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "pressed": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "rest": {
            "type": "textDecorationLines",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/iconEnd": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/iconStart": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "textDecorationLine": {
          "hover": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "pressed": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "rest": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/iconEnd": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/iconStart": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        }
      },
      "variant/tertiary/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "textDecorationLine": {
          "hover": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "pressed": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          },
          "rest": {
            "type": "textDecorationLines",
            "value": "underline",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "menuContent": {
    "defaults": {
      "size": "default",
      "variant": "default"
    },
    "variables": {
      "size/default/root": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "lg",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        }
      },
      "variant/default/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "spectrumColors",
            "value": "gray-3",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "menuItem": {
    "defaults": {
      "size": "default",
      "variant": "default"
    },
    "variables": {
      "divider/variant/default/line": {
        "borderColor": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        }
      },
      "divider/variant/default/root": {},
      "divider/variant/default/text": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "label4",
            "valueType": "alias"
          }
        }
      },
      "item/variant/default/active/off/icon": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "item/variant/default/active/off/root": {
        "backgroundColor": {
          "focused": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "item/variant/default/active/off/text": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "focused": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "hover": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "item/variant/default/active/on/icon": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "item/variant/default/active/on/root": {
        "backgroundColor": {
          "focused": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "item/variant/default/active/on/text": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "focused": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "hover": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/off/endIcon": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/off/root": {
        "backgroundColor": {
          "focused": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/off/startIcon": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/off/text": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "focused": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "hover": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/on/endIcon": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/on/root": {
        "backgroundColor": {
          "focused": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "hover": {
            "type": "spectrumColors",
            "value": "purple-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/on/startIcon": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "itemCheckbox/variant/default/active/on/text": {
        "color": {
          "focused": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "focused": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "hover": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          },
          "rest": {
            "type": "textVariants",
            "value": "ui1",
            "valueType": "alias"
          }
        }
      },
      "size/default/endIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {},
      "size/default/startIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "modal": {
    "defaults": {
      "size": "default",
      "variant": "default"
    },
    "variables": {
      "size/default/actions": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingTop": {
          "rest": {
            "type": "spacingAliases",
            "value": "8",
            "valueType": "alias"
          }
        }
      },
      "size/default/closeIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/default/closeIconContainer": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "size/default/content": {
        "spacingBottom": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "size/default/description": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "label2",
            "valueType": "alias"
          }
        }
      },
      "size/default/header": {
        "spacingBottom": {
          "rest": {
            "type": "spacingAliases",
            "value": "8",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "lg",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-5",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-5",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "8",
            "valueType": "alias"
          }
        }
      },
      "size/default/scrim": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "8",
            "valueType": "alias"
          }
        }
      },
      "size/default/spacingHorizontal": {
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "8",
            "valueType": "alias"
          }
        }
      },
      "size/default/title": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "title2",
            "valueType": "alias"
          }
        }
      },
      "size/default/titleDescriptionWrapper": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "variant/default/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/description": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/root": {
        "backdropBlur": {
          "rest": {
            "type": "positiveIntegers",
            "value": 0,
            "valueType": "custom"
          }
        },
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-5",
            "valueType": "alias"
          }
        },
        "blurBackgroundColorFallback": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-5",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-5",
            "valueType": "alias"
          }
        }
      },
      "variant/default/title": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "motion": {
    "bouncy": {
      "1": {
        "damping": 9.22971294060014,
        "stiffness": 48.8806726225418
      },
      "2": {
        "damping": 12.6341443434966,
        "stiffness": 91.590926913664
      },
      "3": {
        "damping": 19.4021770179049,
        "stiffness": 216.003958772305
      },
      "4": {
        "damping": 37.5417231844303,
        "stiffness": 808.703255942291
      }
    },
    "damped": {
      "1": {
        "damping": 20.5857962643504,
        "stiffness": 62.379681153657
      },
      "2": {
        "damping": 29.3125512813123,
        "stiffness": 126.4780175376
      },
      "3": {
        "damping": 48.9279940135616,
        "stiffness": 352.389233653733
      },
      "4": {
        "damping": 123.426909942563,
        "stiffness": 2242.47454882114
      }
    },
    "smooth": {
      "1": {
        "damping": 16.4686370114803,
        "stiffness": 67.804001253975
      },
      "2": {
        "damping": 23.4500410250498,
        "stiffness": 137.47610601913
      },
      "3": {
        "damping": 39.1423952108493,
        "stiffness": 383.03177571058
      },
      "4": {
        "damping": 98.7415279540508,
        "stiffness": 2437.47233567515
      }
    },
    "subtle": {
      "1": {
        "damping": 13.0431605130924,
        "stiffness": 67.804001253975
      },
      "2": {
        "damping": 18.5724324918395,
        "stiffness": 137.47610601913
      },
      "3": {
        "damping": 31.0007770069926,
        "stiffness": 383.03177571058
      },
      "4": {
        "damping": 78.2032901396082,
        "stiffness": 2437.47233567515
      }
    },
    "veryBouncy": {
      "1": {
        "damping": 6.90229075494619,
        "stiffness": 38.9215274512691
      },
      "2": {
        "damping": 9.15555051421552,
        "stiffness": 68.4813482871123
      },
      "3": {
        "damping": 13.2444649081667,
        "stiffness": 143.308585708439
      },
      "4": {
        "damping": 22.1786265287673,
        "stiffness": 401.85804919503
      }
    }
  },
  "popover": {
    "defaults": {
      "size": "default",
      "variant": "default"
    },
    "variables": {
      "size/default/closeIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/default/closeIconContainer": {
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "size/default/contentWrapper": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {
        "shadow": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        }
      },
      "size/default/svgBase": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "lg",
            "valueType": "alias"
          }
        }
      },
      "size/default/svgBorder": {
        "strokeWidth": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        }
      },
      "variant/default/blur": {
        "backdropBlur": {
          "rest": {
            "type": "positiveIntegers",
            "value": 0,
            "valueType": "custom"
          }
        }
      },
      "variant/default/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/root": {},
      "variant/default/svgBase": {
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "blurBackgroundColorFallback": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "fillOpacity": {
          "rest": {
            "type": "opacitySteps",
            "value": "100",
            "valueType": "alias"
          }
        }
      },
      "variant/default/svgBorder": {
        "stroke": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "radio": {
    "defaults": {
      "size": "sm",
      "variant": "primary"
    },
    "variables": {
      "size/md/radio": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          }
        }
      },
      "size/sm/radio": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "thin",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "4.5",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "4.5",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui4",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/checked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/checked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "red-11",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/checked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/unchecked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "red-2",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/unchecked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert-secondary/value/unchecked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/checked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "xl",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "xl",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/checked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/checked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/unchecked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/unchecked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/alert/value/unchecked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/checked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-10",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/checked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/checked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/unchecked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-4",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/unchecked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/value/unchecked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/checked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "md-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/checked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/checked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/unchecked/radio": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "carbon-3",
            "valueType": "alias"
          },
          "pressed": {
            "type": "spectrumColors",
            "value": "purple-1",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/unchecked/radioCircle": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand-secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/value/unchecked/root": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "scaleMode": {
    "large": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 16,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 32,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 4,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    },
    "medium": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 12,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 24,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 2,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    },
    "small": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 12,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 24,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 2,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    },
    "xLarge": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 16,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 32,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 4,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    },
    "xSmall": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 12,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 24,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 2,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    },
    "xxLarge": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 16,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 32,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 4,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    },
    "xxxLarge": {
      "avatarSizes": {
        "2xl": 72,
        "2xs": 20,
        "3xl": 80,
        "lg": 52,
        "md": 40,
        "sm": 28,
        "xl": 64,
        "xs": 24
      },
      "borderRadius": {
        "full": 9999,
        "lg": 16,
        "md": 8,
        "none": 0,
        "sm": 4,
        "xl": 32,
        "xs": 2
      },
      "borderWidth": {
        "medium": 2,
        "none": 0,
        "thick": 4,
        "thin": 1
      },
      "iconSizes": {
        "lg": 32,
        "md": 24,
        "sm": 16,
        "xs": 12
      }
    }
  },
  "scrim": {
    "defaults": {
      "variant": "default"
    },
    "variables": {
      "variant/default/root": {
        "backdropBlur": {
          "rest": {
            "type": "positiveIntegers",
            "value": 0,
            "valueType": "custom"
          }
        },
        "backgroundColor": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/black",
            "valueType": "alias"
          }
        },
        "opacity": {
          "rest": {
            "type": "opacitySteps",
            "value": "20",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "shadow": {
    "drop": {
      "2xl": [
        {
          "blur": "12",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "6",
          "opacity": "25",
          "spread": "-3"
        }
      ],
      "lg": [
        {
          "blur": "1.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "1",
          "opacity": "10",
          "spread": "-1"
        },
        {
          "blur": "3.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "2.5",
          "opacity": "10",
          "spread": "-0.5"
        }
      ],
      "md": [
        {
          "blur": "6",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "4",
          "opacity": "10",
          "spread": "-1.5"
        },
        {
          "blur": "4",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "1.5",
          "opacity": "10",
          "spread": "-1.5"
        }
      ],
      "none": [],
      "sm": [
        {
          "blur": "0.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "10",
          "spread": "0"
        },
        {
          "blur": "1",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "10",
          "spread": "0"
        }
      ],
      "xl": [
        {
          "blur": "2.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "2",
          "opacity": "10",
          "spread": "-1.5"
        },
        {
          "blur": "6",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "5",
          "opacity": "10",
          "spread": "-1"
        }
      ],
      "xs": [
        {
          "blur": "0.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "5",
          "spread": "0"
        }
      ]
    },
    "inset": {
      "2xl": [
        {
          "blur": "12",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "6",
          "opacity": "25",
          "spread": "-3"
        }
      ],
      "2xl-invert": [
        {
          "blur": "12",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "6",
          "opacity": "25",
          "spread": "-3"
        }
      ],
      "lg": [
        {
          "blur": "1.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "1",
          "opacity": "10",
          "spread": "-1"
        },
        {
          "blur": "3.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "2.5",
          "opacity": "10",
          "spread": "-0.5"
        }
      ],
      "lg-invert": [
        {
          "blur": "1.5",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "1",
          "opacity": "10",
          "spread": "-1"
        },
        {
          "blur": "3.5",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "2.5",
          "opacity": "10",
          "spread": "-0.5"
        }
      ],
      "md": [
        {
          "blur": "6",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "4",
          "opacity": "10",
          "spread": "-1"
        },
        {
          "blur": "4",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "1.5",
          "opacity": "10",
          "spread": "-2"
        }
      ],
      "md-invert": [
        {
          "blur": "1.5",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "1",
          "opacity": "10",
          "spread": "-px"
        },
        {
          "blur": "1",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "0.5",
          "opacity": "10",
          "spread": "-0.5"
        }
      ],
      "none": [],
      "sm": [
        {
          "blur": "0.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "10",
          "spread": "0"
        },
        {
          "blur": "1",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "10",
          "spread": "0"
        }
      ],
      "sm-invert": [
        {
          "blur": "0.5",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "10",
          "spread": "0"
        },
        {
          "blur": "1",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "10",
          "spread": "0"
        }
      ],
      "xl": [
        {
          "blur": "2.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "2",
          "opacity": "10",
          "spread": "-1.5"
        },
        {
          "blur": "6",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "5",
          "opacity": "10",
          "spread": "-1"
        }
      ],
      "xl-invert": [
        {
          "blur": "6",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "4",
          "opacity": "10",
          "spread": "-3.5"
        },
        {
          "blur": "14",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "10",
          "opacity": "10",
          "spread": "-2"
        }
      ],
      "xs": [
        {
          "blur": "0.5",
          "color": {
            "type": "palette",
            "value": "primary"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "5",
          "spread": "0"
        }
      ],
      "xs-invert": [
        {
          "blur": "0.5",
          "color": {
            "type": "always",
            "value": "always/white"
          },
          "offsetX": "0",
          "offsetY": "px",
          "opacity": "5",
          "spread": "0"
        }
      ]
    }
  },
  "switch": {
    "defaults": {
      "size": "md",
      "variant": "default"
    },
    "variables": {
      "size/md/handle": {
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "6",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "6",
            "valueType": "alias"
          }
        }
      },
      "size/md/handleIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/md/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui2",
            "valueType": "alias"
          }
        }
      },
      "size/md/switch": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "7",
            "valueType": "alias"
          }
        },
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "0.5",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "12",
            "valueType": "alias"
          }
        }
      },
      "size/sm/handle": {
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        }
      },
      "size/sm/handleIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/sm/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui4",
            "valueType": "alias"
          }
        }
      },
      "size/sm/switch": {
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "height": {
          "rest": {
            "type": "spacingAliases",
            "value": "5",
            "valueType": "alias"
          }
        },
        "spacing": {
          "rest": {
            "type": "spacingAliases",
            "value": "0.5",
            "valueType": "alias"
          }
        },
        "width": {
          "rest": {
            "type": "spacingAliases",
            "value": "8",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/off/handle": {
        "backgroundColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "xl",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/off/handleIcon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "muted",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/off/root": {
        "labelColor": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/off/switch": {
        "backgroundColor": {
          "hover": {
            "type": "spectrumColors",
            "value": "gray-8",
            "valueType": "alias"
          },
          "rest": {
            "type": "spectrumColors",
            "value": "gray-8",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/on/handle": {
        "backgroundColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/white",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl-invert",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "xl",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/on/handleIcon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/on/root": {
        "labelColor": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/default/active/on/switch": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "2xl",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "tab": {
    "defaults": {
      "size": "default",
      "variant": "primary"
    },
    "variables": {
      "size/default/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "2.5",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3/emphasized",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/active/off/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/active/off/root": {
        "backgroundColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "hover": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        },
        "underlineColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "underlineWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/active/on/icon": {
        "color": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          }
        }
      },
      "variant/primary/active/on/root": {
        "backgroundColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "brand",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "hover": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        },
        "underlineColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          }
        },
        "underlineWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "medium",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/active/off/icon": {
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/active/off/root": {
        "backgroundColor": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "tertiary",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        },
        "underlineColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "underlineWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/active/on/icon": {
        "color": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/active/on/root": {
        "backgroundColor": {
          "hover": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "hover": {
            "type": "elevationAliases",
            "value": "elevation-1",
            "valueType": "alias"
          },
          "pressed": {
            "type": "elevationAliases",
            "value": "elevation-1",
            "valueType": "alias"
          },
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-1",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "hover": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "color": {
          "hover": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "pressed": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          },
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/brand",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "hover": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "hover": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "pressed": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          },
          "rest": {
            "type": "shadowVariants",
            "value": "sm",
            "valueType": "alias"
          }
        },
        "underlineColor": {
          "hover": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "pressed": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          },
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "underlineWidth": {
          "hover": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "pressed": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          },
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "tabs": {
    "defaults": {
      "variant": "primary"
    },
    "variables": {
      "variant/primary/root": {
        "backgroundColor": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "none",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "none",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "0",
            "valueType": "alias"
          }
        }
      },
      "variant/secondary/root": {
        "backgroundColor": {
          "rest": {
            "type": "backgroundPaletteColors",
            "value": "secondary",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "linePaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "full",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "insetShadow": {
          "rest": {
            "type": "shadowVariantsWithInvert",
            "value": "sm",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "1.5",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "toast": {
    "defaults": {
      "size": "default",
      "variant": "info"
    },
    "variables": {
      "size/default/actionButton": {
        "buttonSize": {
          "rest": {
            "type": "buttonSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/default/closeIcon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "sm",
            "valueType": "alias"
          }
        }
      },
      "size/default/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "md",
            "valueType": "alias"
          }
        }
      },
      "size/default/label": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui1/emphasized",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "lg",
            "valueType": "alias"
          }
        },
        "borderWidth": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "4",
            "valueType": "alias"
          }
        }
      },
      "variant/error/actionButton": {
        "buttonVariant": {
          "rest": {
            "type": "buttonVariantsFlat",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/error/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/error/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "alert",
            "valueType": "alias"
          }
        },
        "iconVariant": {
          "rest": {
            "type": "iconVariants",
            "value": "fill",
            "valueType": "alias"
          }
        }
      },
      "variant/error/root": {
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/actionButton": {
        "buttonVariant": {
          "rest": {
            "type": "buttonVariantsFlat",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/info/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "info",
            "valueType": "alias"
          }
        },
        "iconVariant": {
          "rest": {
            "type": "iconVariants",
            "value": "fill",
            "valueType": "alias"
          }
        }
      },
      "variant/info/root": {
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/loading/actionButton": {
        "buttonVariant": {
          "rest": {
            "type": "buttonVariantsFlat",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/loading/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/loading/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        },
        "iconVariant": {
          "rest": {
            "type": "iconVariants",
            "value": "fill",
            "valueType": "alias"
          }
        }
      },
      "variant/loading/root": {
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/success/actionButton": {
        "buttonVariant": {
          "rest": {
            "type": "buttonVariantsFlat",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/success/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/success/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "positive",
            "valueType": "alias"
          }
        },
        "iconVariant": {
          "rest": {
            "type": "iconVariants",
            "value": "fill",
            "valueType": "alias"
          }
        }
      },
      "variant/success/root": {
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/actionButton": {
        "buttonVariant": {
          "rest": {
            "type": "buttonVariantsFlat",
            "value": "secondary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/closeIcon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/icon": {
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "warning",
            "valueType": "alias"
          }
        },
        "iconVariant": {
          "rest": {
            "type": "iconVariants",
            "value": "fill",
            "valueType": "alias"
          }
        }
      },
      "variant/warning/root": {
        "backgroundColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "borderColor": {
          "rest": {
            "type": "elevationAliases",
            "value": "elevation-4",
            "valueType": "alias"
          }
        },
        "color": {
          "rest": {
            "type": "foregroundPaletteColors",
            "value": "primary",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "tooltip": {
    "defaults": {
      "size": "default",
      "variant": "default"
    },
    "variables": {
      "size/default/body": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui3/emphasized",
            "valueType": "alias"
          }
        }
      },
      "size/default/endContent": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "caption1",
            "valueType": "alias"
          }
        }
      },
      "size/default/icon": {
        "size": {
          "rest": {
            "type": "iconSizes",
            "value": "xs",
            "valueType": "alias"
          }
        }
      },
      "size/default/root": {
        "gap": {
          "rest": {
            "type": "spacingAliases",
            "value": "1",
            "valueType": "alias"
          }
        },
        "shadow": {
          "rest": {
            "type": "shadowVariants",
            "value": "none",
            "valueType": "alias"
          }
        },
        "spacingHorizontal": {
          "rest": {
            "type": "spacingAliases",
            "value": "3",
            "valueType": "alias"
          }
        },
        "spacingVertical": {
          "rest": {
            "type": "spacingAliases",
            "value": "2",
            "valueType": "alias"
          }
        }
      },
      "size/default/svg": {
        "borderRadius": {
          "rest": {
            "type": "borderRadii",
            "value": "md",
            "valueType": "alias"
          }
        },
        "strokeWidth": {
          "rest": {
            "type": "borderWidths",
            "value": "none",
            "valueType": "alias"
          }
        }
      },
      "size/default/title": {
        "textVariant": {
          "rest": {
            "type": "textVariants",
            "value": "ui1/emphasized",
            "valueType": "alias"
          }
        }
      },
      "variant/default/blur": {
        "backdropBlur": {
          "rest": {
            "type": "positiveIntegers",
            "value": 0,
            "valueType": "custom"
          }
        }
      },
      "variant/default/icon": {
        "color": {
          "rest": {
            "type": "spectrumColors",
            "value": "gray-0",
            "valueType": "alias"
          }
        }
      },
      "variant/default/root": {
        "color": {
          "rest": {
            "type": "spectrumColors",
            "value": "gray-0",
            "valueType": "alias"
          }
        }
      },
      "variant/default/svg": {
        "backgroundColor": {
          "rest": {
            "type": "spectrumColors",
            "value": "carbon-15",
            "valueType": "alias"
          }
        },
        "blurBackgroundColorFallback": {
          "rest": {
            "type": "spectrumColors",
            "value": "carbon-15",
            "valueType": "alias"
          }
        },
        "fillOpacity": {
          "rest": {
            "type": "opacitySteps",
            "value": "90",
            "valueType": "alias"
          }
        },
        "stroke": {
          "rest": {
            "type": "alwaysPaletteAliases",
            "value": "always/transparent",
            "valueType": "alias"
          }
        }
      }
    }
  },
  "typography": {
    "body1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 24
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 22
          },
          "lg": {
            "type": "px",
            "value": 22
          },
          "md": {
            "type": "px",
            "value": 24
          },
          "sm": {
            "type": "px",
            "value": 24
          },
          "xl": {
            "type": "px",
            "value": 22
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 26
          },
          "lg": {
            "type": "px",
            "value": 26
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 26
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "body1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 24
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 22
          },
          "lg": {
            "type": "px",
            "value": 22
          },
          "md": {
            "type": "px",
            "value": 24
          },
          "sm": {
            "type": "px",
            "value": 24
          },
          "xl": {
            "type": "px",
            "value": 22
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 26
          },
          "lg": {
            "type": "px",
            "value": 26
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 26
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "caption1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 15
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 13
          },
          "lg": {
            "type": "px",
            "value": 13
          },
          "md": {
            "type": "px",
            "value": 15
          },
          "sm": {
            "type": "px",
            "value": 15
          },
          "xl": {
            "type": "px",
            "value": 13
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 20
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 20
          },
          "sm": {
            "type": "px",
            "value": 20
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "caption1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 15
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 13
          },
          "lg": {
            "type": "px",
            "value": 13
          },
          "md": {
            "type": "px",
            "value": 15
          },
          "sm": {
            "type": "px",
            "value": 15
          },
          "xl": {
            "type": "px",
            "value": 13
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 20
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 20
          },
          "sm": {
            "type": "px",
            "value": 20
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "caption2": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 12
          },
          "lg": {
            "type": "px",
            "value": 12
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 12
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 18
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 18
          },
          "sm": {
            "type": "px",
            "value": 18
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "caption2/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 12
          },
          "lg": {
            "type": "px",
            "value": 12
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 12
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 18
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 18
          },
          "sm": {
            "type": "px",
            "value": 18
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "display1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 52
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 64
          },
          "lg": {
            "type": "px",
            "value": 64
          },
          "md": {
            "type": "px",
            "value": 52
          },
          "sm": {
            "type": "px",
            "value": 52
          },
          "xl": {
            "type": "px",
            "value": 64
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": -1
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": -1
          },
          "lg": {
            "type": "px",
            "value": -1
          },
          "md": {
            "type": "px",
            "value": -1
          },
          "sm": {
            "type": "px",
            "value": -1
          },
          "xl": {
            "type": "px",
            "value": -1
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 56
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 64
          },
          "lg": {
            "type": "px",
            "value": 64
          },
          "md": {
            "type": "px",
            "value": 56
          },
          "sm": {
            "type": "px",
            "value": 56
          },
          "xl": {
            "type": "px",
            "value": 64
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "display1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 52
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 64
          },
          "lg": {
            "type": "px",
            "value": 64
          },
          "md": {
            "type": "px",
            "value": 52
          },
          "sm": {
            "type": "px",
            "value": 52
          },
          "xl": {
            "type": "px",
            "value": 64
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": -1
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": -1
          },
          "lg": {
            "type": "px",
            "value": -1
          },
          "md": {
            "type": "px",
            "value": -1
          },
          "sm": {
            "type": "px",
            "value": -1
          },
          "xl": {
            "type": "px",
            "value": -1
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 56
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 64
          },
          "lg": {
            "type": "px",
            "value": 64
          },
          "md": {
            "type": "px",
            "value": 56
          },
          "sm": {
            "type": "px",
            "value": 56
          },
          "xl": {
            "type": "px",
            "value": 64
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "display2": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 44
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 56
          },
          "lg": {
            "type": "px",
            "value": 56
          },
          "md": {
            "type": "px",
            "value": 44
          },
          "sm": {
            "type": "px",
            "value": 44
          },
          "xl": {
            "type": "px",
            "value": 56
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": -1
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": -1
          },
          "lg": {
            "type": "px",
            "value": -1
          },
          "md": {
            "type": "px",
            "value": -1
          },
          "sm": {
            "type": "px",
            "value": -1
          },
          "xl": {
            "type": "px",
            "value": -1
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 48
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 58
          },
          "lg": {
            "type": "px",
            "value": 58
          },
          "md": {
            "type": "px",
            "value": 48
          },
          "sm": {
            "type": "px",
            "value": 48
          },
          "xl": {
            "type": "px",
            "value": 58
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "display2/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 44
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 56
          },
          "lg": {
            "type": "px",
            "value": 56
          },
          "md": {
            "type": "px",
            "value": 44
          },
          "sm": {
            "type": "px",
            "value": 44
          },
          "xl": {
            "type": "px",
            "value": 56
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": -1
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": -1
          },
          "lg": {
            "type": "px",
            "value": -1
          },
          "md": {
            "type": "px",
            "value": -1
          },
          "sm": {
            "type": "px",
            "value": -1
          },
          "xl": {
            "type": "px",
            "value": -1
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 48
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 58
          },
          "lg": {
            "type": "px",
            "value": 58
          },
          "md": {
            "type": "px",
            "value": 48
          },
          "sm": {
            "type": "px",
            "value": 48
          },
          "xl": {
            "type": "px",
            "value": 58
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "display3": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 40
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 48
          },
          "lg": {
            "type": "px",
            "value": 48
          },
          "md": {
            "type": "px",
            "value": 40
          },
          "sm": {
            "type": "px",
            "value": 40
          },
          "xl": {
            "type": "px",
            "value": 48
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": -1
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": -1
          },
          "lg": {
            "type": "px",
            "value": -1
          },
          "md": {
            "type": "px",
            "value": -1
          },
          "sm": {
            "type": "px",
            "value": -1
          },
          "xl": {
            "type": "px",
            "value": -1
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 44
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 58
          },
          "lg": {
            "type": "px",
            "value": 58
          },
          "md": {
            "type": "px",
            "value": 44
          },
          "sm": {
            "type": "px",
            "value": 44
          },
          "xl": {
            "type": "px",
            "value": 58
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "display3/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 40
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 48
          },
          "lg": {
            "type": "px",
            "value": 48
          },
          "md": {
            "type": "px",
            "value": 40
          },
          "sm": {
            "type": "px",
            "value": 40
          },
          "xl": {
            "type": "px",
            "value": 48
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": -1
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": -1
          },
          "lg": {
            "type": "px",
            "value": -1
          },
          "md": {
            "type": "px",
            "value": -1
          },
          "sm": {
            "type": "px",
            "value": -1
          },
          "xl": {
            "type": "px",
            "value": -1
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 44
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 58
          },
          "lg": {
            "type": "px",
            "value": 58
          },
          "md": {
            "type": "px",
            "value": 44
          },
          "sm": {
            "type": "px",
            "value": 44
          },
          "xl": {
            "type": "px",
            "value": 58
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "headline1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 26
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 24
          },
          "lg": {
            "type": "px",
            "value": 24
          },
          "md": {
            "type": "px",
            "value": 26
          },
          "sm": {
            "type": "px",
            "value": 26
          },
          "xl": {
            "type": "px",
            "value": 24
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 30
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 28
          },
          "lg": {
            "type": "px",
            "value": 28
          },
          "md": {
            "type": "px",
            "value": 30
          },
          "sm": {
            "type": "px",
            "value": 30
          },
          "xl": {
            "type": "px",
            "value": 28
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "headline1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 26
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 24
          },
          "lg": {
            "type": "px",
            "value": 24
          },
          "md": {
            "type": "px",
            "value": 26
          },
          "sm": {
            "type": "px",
            "value": 26
          },
          "xl": {
            "type": "px",
            "value": 24
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 30
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 28
          },
          "lg": {
            "type": "px",
            "value": 28
          },
          "md": {
            "type": "px",
            "value": 30
          },
          "sm": {
            "type": "px",
            "value": 30
          },
          "xl": {
            "type": "px",
            "value": 28
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 22
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 20
          },
          "lg": {
            "type": "px",
            "value": 20
          },
          "md": {
            "type": "px",
            "value": 22
          },
          "sm": {
            "type": "px",
            "value": 22
          },
          "xl": {
            "type": "px",
            "value": 20
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 24
          },
          "lg": {
            "type": "px",
            "value": 24
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 24
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 22
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 20
          },
          "lg": {
            "type": "px",
            "value": 20
          },
          "md": {
            "type": "px",
            "value": 22
          },
          "sm": {
            "type": "px",
            "value": 22
          },
          "xl": {
            "type": "px",
            "value": 20
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 24
          },
          "lg": {
            "type": "px",
            "value": 24
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 24
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label2": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 20
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 18
          },
          "lg": {
            "type": "px",
            "value": 18
          },
          "md": {
            "type": "px",
            "value": 20
          },
          "sm": {
            "type": "px",
            "value": 20
          },
          "xl": {
            "type": "px",
            "value": 18
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 26
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 22
          },
          "lg": {
            "type": "px",
            "value": 22
          },
          "md": {
            "type": "px",
            "value": 26
          },
          "sm": {
            "type": "px",
            "value": 26
          },
          "xl": {
            "type": "px",
            "value": 22
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label2/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 20
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 18
          },
          "lg": {
            "type": "px",
            "value": 18
          },
          "md": {
            "type": "px",
            "value": 20
          },
          "sm": {
            "type": "px",
            "value": 20
          },
          "xl": {
            "type": "px",
            "value": 18
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 26
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 22
          },
          "lg": {
            "type": "px",
            "value": 22
          },
          "md": {
            "type": "px",
            "value": 26
          },
          "sm": {
            "type": "px",
            "value": 26
          },
          "xl": {
            "type": "px",
            "value": 22
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label3": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 18
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 18
          },
          "sm": {
            "type": "px",
            "value": 18
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 22
          },
          "lg": {
            "type": "px",
            "value": 22
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 22
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label3/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 18
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 18
          },
          "sm": {
            "type": "px",
            "value": 18
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 22
          },
          "lg": {
            "type": "px",
            "value": 22
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 22
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label4": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 24
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 18
          },
          "lg": {
            "type": "px",
            "value": 18
          },
          "md": {
            "type": "px",
            "value": 24
          },
          "sm": {
            "type": "px",
            "value": 24
          },
          "xl": {
            "type": "px",
            "value": 18
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "label4/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 24
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 18
          },
          "lg": {
            "type": "px",
            "value": 18
          },
          "md": {
            "type": "px",
            "value": 24
          },
          "sm": {
            "type": "px",
            "value": 24
          },
          "xl": {
            "type": "px",
            "value": 18
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "legal1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 13
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 11
          },
          "lg": {
            "type": "px",
            "value": 11
          },
          "md": {
            "type": "px",
            "value": 13
          },
          "sm": {
            "type": "px",
            "value": 13
          },
          "xl": {
            "type": "px",
            "value": 11
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0.25
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0.25
          },
          "lg": {
            "type": "px",
            "value": 0.25
          },
          "md": {
            "type": "px",
            "value": 0.25
          },
          "sm": {
            "type": "px",
            "value": 0.25
          },
          "xl": {
            "type": "px",
            "value": 0.25
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "legal1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 13
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 11
          },
          "lg": {
            "type": "px",
            "value": 11
          },
          "md": {
            "type": "px",
            "value": 13
          },
          "sm": {
            "type": "px",
            "value": 13
          },
          "xl": {
            "type": "px",
            "value": 11
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0.25
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0.25
          },
          "lg": {
            "type": "px",
            "value": 0.25
          },
          "md": {
            "type": "px",
            "value": 0.25
          },
          "sm": {
            "type": "px",
            "value": 0.25
          },
          "xl": {
            "type": "px",
            "value": 0.25
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 36
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 40
          },
          "lg": {
            "type": "px",
            "value": 40
          },
          "md": {
            "type": "px",
            "value": 36
          },
          "sm": {
            "type": "px",
            "value": 36
          },
          "xl": {
            "type": "px",
            "value": 40
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 40
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 42
          },
          "lg": {
            "type": "px",
            "value": 42
          },
          "md": {
            "type": "px",
            "value": 40
          },
          "sm": {
            "type": "px",
            "value": 40
          },
          "xl": {
            "type": "px",
            "value": 42
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 36
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 40
          },
          "lg": {
            "type": "px",
            "value": 40
          },
          "md": {
            "type": "px",
            "value": 36
          },
          "sm": {
            "type": "px",
            "value": 36
          },
          "xl": {
            "type": "px",
            "value": 40
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 40
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 42
          },
          "lg": {
            "type": "px",
            "value": 42
          },
          "md": {
            "type": "px",
            "value": 40
          },
          "sm": {
            "type": "px",
            "value": 40
          },
          "xl": {
            "type": "px",
            "value": 42
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title2": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 32
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 36
          },
          "lg": {
            "type": "px",
            "value": 36
          },
          "md": {
            "type": "px",
            "value": 32
          },
          "sm": {
            "type": "px",
            "value": 32
          },
          "xl": {
            "type": "px",
            "value": 36
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 36
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 42
          },
          "lg": {
            "type": "px",
            "value": 42
          },
          "md": {
            "type": "px",
            "value": 36
          },
          "sm": {
            "type": "px",
            "value": 36
          },
          "xl": {
            "type": "px",
            "value": 42
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title2/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 32
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 36
          },
          "lg": {
            "type": "px",
            "value": 36
          },
          "md": {
            "type": "px",
            "value": 32
          },
          "sm": {
            "type": "px",
            "value": 32
          },
          "xl": {
            "type": "px",
            "value": 36
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 36
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 42
          },
          "lg": {
            "type": "px",
            "value": 42
          },
          "md": {
            "type": "px",
            "value": 36
          },
          "sm": {
            "type": "px",
            "value": 36
          },
          "xl": {
            "type": "px",
            "value": 42
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title3": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 30
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 32
          },
          "lg": {
            "type": "px",
            "value": 32
          },
          "md": {
            "type": "px",
            "value": 30
          },
          "sm": {
            "type": "px",
            "value": 30
          },
          "xl": {
            "type": "px",
            "value": 32
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 34
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 36
          },
          "lg": {
            "type": "px",
            "value": 36
          },
          "md": {
            "type": "px",
            "value": 34
          },
          "sm": {
            "type": "px",
            "value": 34
          },
          "xl": {
            "type": "px",
            "value": 36
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title3/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 30
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 32
          },
          "lg": {
            "type": "px",
            "value": 32
          },
          "md": {
            "type": "px",
            "value": 30
          },
          "sm": {
            "type": "px",
            "value": 30
          },
          "xl": {
            "type": "px",
            "value": 32
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 34
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 36
          },
          "lg": {
            "type": "px",
            "value": 36
          },
          "md": {
            "type": "px",
            "value": 34
          },
          "sm": {
            "type": "px",
            "value": 34
          },
          "xl": {
            "type": "px",
            "value": 36
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title4": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 28
          },
          "lg": {
            "type": "px",
            "value": 28
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 28
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 32
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 32
          },
          "lg": {
            "type": "px",
            "value": 32
          },
          "md": {
            "type": "px",
            "value": 32
          },
          "sm": {
            "type": "px",
            "value": 32
          },
          "xl": {
            "type": "px",
            "value": 32
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "title4/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 28
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 28
          },
          "lg": {
            "type": "px",
            "value": 28
          },
          "md": {
            "type": "px",
            "value": 28
          },
          "sm": {
            "type": "px",
            "value": 28
          },
          "xl": {
            "type": "px",
            "value": 28
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 700
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 700
          },
          "lg": {
            "type": "unitless",
            "value": 700
          },
          "md": {
            "type": "unitless",
            "value": 700
          },
          "sm": {
            "type": "unitless",
            "value": 700
          },
          "xl": {
            "type": "unitless",
            "value": 700
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 32
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 32
          },
          "lg": {
            "type": "px",
            "value": 32
          },
          "md": {
            "type": "px",
            "value": 32
          },
          "sm": {
            "type": "px",
            "value": 32
          },
          "xl": {
            "type": "px",
            "value": 32
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui1": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 600
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 600
          },
          "lg": {
            "type": "unitless",
            "value": 600
          },
          "md": {
            "type": "unitless",
            "value": 600
          },
          "sm": {
            "type": "unitless",
            "value": 600
          },
          "xl": {
            "type": "unitless",
            "value": 600
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.6
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.6
          },
          "lg": {
            "type": "px",
            "value": 17.6
          },
          "md": {
            "type": "px",
            "value": 17.6
          },
          "sm": {
            "type": "px",
            "value": 17.6
          },
          "xl": {
            "type": "px",
            "value": 17.6
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui1/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 600
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 600
          },
          "lg": {
            "type": "unitless",
            "value": 600
          },
          "md": {
            "type": "unitless",
            "value": 600
          },
          "sm": {
            "type": "unitless",
            "value": 600
          },
          "xl": {
            "type": "unitless",
            "value": 600
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.6
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.6
          },
          "lg": {
            "type": "px",
            "value": 17.6
          },
          "md": {
            "type": "px",
            "value": 17.6
          },
          "sm": {
            "type": "px",
            "value": 17.6
          },
          "xl": {
            "type": "px",
            "value": 17.6
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui2": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.6
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.6
          },
          "lg": {
            "type": "px",
            "value": 17.6
          },
          "md": {
            "type": "px",
            "value": 17.6
          },
          "sm": {
            "type": "px",
            "value": 17.6
          },
          "xl": {
            "type": "px",
            "value": 17.6
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui2/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 16
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 16
          },
          "lg": {
            "type": "px",
            "value": 16
          },
          "md": {
            "type": "px",
            "value": 16
          },
          "sm": {
            "type": "px",
            "value": 16
          },
          "xl": {
            "type": "px",
            "value": 16
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.6
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.6
          },
          "lg": {
            "type": "px",
            "value": 17.6
          },
          "md": {
            "type": "px",
            "value": 17.6
          },
          "sm": {
            "type": "px",
            "value": 17.6
          },
          "xl": {
            "type": "px",
            "value": 17.6
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui3": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 600
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 600
          },
          "lg": {
            "type": "unitless",
            "value": 600
          },
          "md": {
            "type": "unitless",
            "value": 600
          },
          "sm": {
            "type": "unitless",
            "value": 600
          },
          "xl": {
            "type": "unitless",
            "value": 600
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 15.4
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 15.4
          },
          "lg": {
            "type": "px",
            "value": 15.4
          },
          "md": {
            "type": "px",
            "value": 15.4
          },
          "sm": {
            "type": "px",
            "value": 15.4
          },
          "xl": {
            "type": "px",
            "value": 15.4
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui3/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 600
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 600
          },
          "lg": {
            "type": "unitless",
            "value": 600
          },
          "md": {
            "type": "unitless",
            "value": 600
          },
          "sm": {
            "type": "unitless",
            "value": 600
          },
          "xl": {
            "type": "unitless",
            "value": 600
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 15.4
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 15.4
          },
          "lg": {
            "type": "px",
            "value": 15.4
          },
          "md": {
            "type": "px",
            "value": 15.4
          },
          "sm": {
            "type": "px",
            "value": 15.4
          },
          "xl": {
            "type": "px",
            "value": 15.4
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui4": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.5
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.5
          },
          "lg": {
            "type": "px",
            "value": 17.5
          },
          "md": {
            "type": "px",
            "value": 17.5
          },
          "sm": {
            "type": "px",
            "value": 17.5
          },
          "xl": {
            "type": "px",
            "value": 17.5
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui4/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.5
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.5
          },
          "lg": {
            "type": "px",
            "value": 17.5
          },
          "md": {
            "type": "px",
            "value": 17.5
          },
          "sm": {
            "type": "px",
            "value": 17.5
          },
          "xl": {
            "type": "px",
            "value": 17.5
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui5": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.5
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.5
          },
          "lg": {
            "type": "px",
            "value": 17.5
          },
          "md": {
            "type": "px",
            "value": 17.5
          },
          "sm": {
            "type": "px",
            "value": 17.5
          },
          "xl": {
            "type": "px",
            "value": 17.5
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui5/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.5
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.5
          },
          "lg": {
            "type": "px",
            "value": 17.5
          },
          "md": {
            "type": "px",
            "value": 17.5
          },
          "sm": {
            "type": "px",
            "value": 17.5
          },
          "xl": {
            "type": "px",
            "value": 17.5
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui6": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.5
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.5
          },
          "lg": {
            "type": "px",
            "value": 17.5
          },
          "md": {
            "type": "px",
            "value": 17.5
          },
          "sm": {
            "type": "px",
            "value": 17.5
          },
          "xl": {
            "type": "px",
            "value": 17.5
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    },
    "ui6/emphasized": {
      "fontFamily": {
        "base": "sans",
        "breakpoints": {
          "2xl": "sans",
          "lg": "sans",
          "md": "sans",
          "sm": "sans",
          "xl": "sans"
        }
      },
      "fontSize": {
        "base": {
          "type": "px",
          "value": 14
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 14
          },
          "lg": {
            "type": "px",
            "value": 14
          },
          "md": {
            "type": "px",
            "value": 14
          },
          "sm": {
            "type": "px",
            "value": 14
          },
          "xl": {
            "type": "px",
            "value": 14
          }
        }
      },
      "fontSlant": {
        "base": {
          "type": "unitless",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 0
          },
          "lg": {
            "type": "unitless",
            "value": 0
          },
          "md": {
            "type": "unitless",
            "value": 0
          },
          "sm": {
            "type": "unitless",
            "value": 0
          },
          "xl": {
            "type": "unitless",
            "value": 0
          }
        }
      },
      "fontWeight": {
        "base": {
          "type": "unitless",
          "value": 450
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 450
          },
          "lg": {
            "type": "unitless",
            "value": 450
          },
          "md": {
            "type": "unitless",
            "value": 450
          },
          "sm": {
            "type": "unitless",
            "value": 450
          },
          "xl": {
            "type": "unitless",
            "value": 450
          }
        }
      },
      "fontWidth": {
        "base": {
          "type": "unitless",
          "value": 75
        },
        "breakpoints": {
          "2xl": {
            "type": "unitless",
            "value": 75
          },
          "lg": {
            "type": "unitless",
            "value": 75
          },
          "md": {
            "type": "unitless",
            "value": 75
          },
          "sm": {
            "type": "unitless",
            "value": 75
          },
          "xl": {
            "type": "unitless",
            "value": 75
          }
        }
      },
      "letterSpacing": {
        "base": {
          "type": "px",
          "value": 0
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 0
          },
          "lg": {
            "type": "px",
            "value": 0
          },
          "md": {
            "type": "px",
            "value": 0
          },
          "sm": {
            "type": "px",
            "value": 0
          },
          "xl": {
            "type": "px",
            "value": 0
          }
        }
      },
      "lineHeight": {
        "base": {
          "type": "px",
          "value": 17.5
        },
        "breakpoints": {
          "2xl": {
            "type": "px",
            "value": 17.5
          },
          "lg": {
            "type": "px",
            "value": 17.5
          },
          "md": {
            "type": "px",
            "value": 17.5
          },
          "sm": {
            "type": "px",
            "value": 17.5
          },
          "xl": {
            "type": "px",
            "value": 17.5
          }
        }
      },
      "textTransform": {
        "base": "none",
        "breakpoints": {
          "2xl": "none",
          "lg": "none",
          "md": "none",
          "sm": "none",
          "xl": "none"
        }
      }
    }
  },
  "version": "v0.92.0"
} as UniversalTokensConfig;

export const bottomSheetRuntimeConfig: UDSBottomSheetConfigContextType = {
  "backgroundColor": {
    "default": "primary"
  }
};

export const breakpointsRuntimeConfig: UDSBreakpointsConfigContextType = {
  "breakpoints": {
    "2xl": "1536px",
    "lg": "1024px",
    "md": "768px",
    "sm": "640px",
    "xl": "1280px"
  }
};

export const popoverRuntimeConfig: UDSPopoverConfigContextType = {
  "animationDuration": 200,
  "borderRadius": {
    "default": 12
  },
  "defaultSize": "default",
  "defaultVariant": "default",
  "dismissButtonSpacing": {
    "default": "2"
  },
  "dismissIconSize": {
    "default": 16
  },
  "gap": {
    "default": "3"
  },
  "placement": "top",
  "placementMap": {
    "bottom": "bottom",
    "bottom-end": "bottom-end",
    "bottom-start": "bottom-start",
    "end": "right",
    "end-bottom": "right-end",
    "end-top": "right-start",
    "start": "left",
    "start-bottom": "left-end",
    "start-top": "left-start",
    "top": "top",
    "top-end": "top-end",
    "top-start": "top-start"
  },
  "spacingHorizontal": {
    "default": "5"
  },
  "spacingVertical": {
    "default": "5"
  }
};

export const toastRuntimeConfig: UDSToastConfigContextType = {
  "autoClose": 6000,
  "backgroundColor": {
    "error": "elevation-4",
    "info": "elevation-4",
    "loading": "elevation-4",
    "success": "elevation-4",
    "warning": "elevation-4"
  },
  "buttonSize": {
    "default": "sm"
  },
  "buttonVariant": {
    "error": "secondary",
    "info": "secondary",
    "loading": "secondary",
    "success": "secondary",
    "warning": "secondary"
  },
  "defaultSize": "default",
  "defaultVariant": "info",
  "iconSize": {
    "default": "md"
  },
  "iconVariant": {
    "error": "fill",
    "info": "fill",
    "loading": "fill",
    "success": "fill",
    "warning": "fill"
  },
  "position": "bottom-center",
  "textColor": {
    "error": "primary",
    "info": "primary",
    "loading": "primary",
    "success": "primary",
    "warning": "primary"
  },
  "textVariant": {
    "default": "ui1/emphasized"
  }
};

export const tooltipRuntimeConfig: UDSTooltipConfigContextType = {
  "animationDuration": 200,
  "borderRadius": {
    "default": 8
  },
  "placement": "top",
  "placementMap": {
    "bottom": "bottom",
    "bottom-end": "bottom-end",
    "bottom-start": "bottom-start",
    "end": "right",
    "end-bottom": "right-end",
    "end-top": "right-start",
    "start": "left",
    "start-bottom": "left-end",
    "start-top": "left-start",
    "top": "top",
    "top-end": "top-end",
    "top-start": "top-start"
  }
};

export const runtimeConfig: UDSConfigContextType = {
  bottomSheet: bottomSheetRuntimeConfig,
  breakpoints: breakpointsRuntimeConfig,
  popover: popoverRuntimeConfig,
  toast: toastRuntimeConfig,
  tooltip: tooltipRuntimeConfig,
};

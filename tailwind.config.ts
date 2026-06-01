import type { Config } from 'tailwindcss'
import { tailwindPlugin, getUDSContent } from '@yahoo/uds/tailwind/plugin'
import { config as udsTokens } from './uds.config'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}', ...getUDSContent()],
  plugins: [tailwindPlugin({ config: udsTokens })],
} satisfies Config

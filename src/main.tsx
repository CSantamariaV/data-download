import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { UDSConfigProvider, SpringMotionConfig } from '@yahoo/uds'
import { runtimeConfig } from '../uds.config'
import { App } from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UDSConfigProvider value={runtimeConfig}>
      <SpringMotionConfig>
        <App />
      </SpringMotionConfig>
    </UDSConfigProvider>
  </StrictMode>,
)

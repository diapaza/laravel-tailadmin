/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

interface ImportMetaEnv {
  readonly BASE_URL: string
  readonly APP_NAME: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'dropzone' {
  interface DropzoneOptions {
    url?: string
    thumbnailWidth?: number
    maxFilesize?: number
    acceptedFiles?: string
    headers?: Record<string, string>
    dictDefaultMessage?: string
    init?: (this: Dropzone) => void
  }

  class Dropzone {
    static autoDiscover: boolean
    constructor(element: string | HTMLElement, options?: DropzoneOptions)
    on(event: string, listener: (...args: unknown[]) => void): void
    destroy(): void
  }

  export default Dropzone
}

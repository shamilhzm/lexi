/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** `'1'` in a build for an app store — see `vite.config.ts` and `lib/platform.ts`. */
  readonly VITE_STORE_BUILD?: string;
}

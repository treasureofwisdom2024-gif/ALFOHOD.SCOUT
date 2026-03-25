import reactHooks from 'eslint-plugin-react-hooks'
import {defineConfig} from 'eslint/config'
export default defineConfig([
  {
    // These folders are ignored to speed up linting and avoid errors in build files
    ignores: ['.next/', 'next-env.d.ts', 'public/', 'node_modules/', '.sanity/']
  },
  {
    // Standard React Hooks rules (no hooks inside loops or conditions!)
    ...reactHooks.configs.flat.recommended,
  }
])

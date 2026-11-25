import {defineConfig} from 'vitest/config'
import {createRequire} from 'node:module'
import {dirname} from 'node:path'
const require=createRequire(new URL('../../packages/client/ui-primitives/package.json',import.meta.url))
export default defineConfig({resolve:{alias:{react:dirname(require.resolve('react/package.json')),'react-dom':dirname(require.resolve('react-dom/package.json'))}},test:{environment:'jsdom',include:['painting-workbench/tests/*.client.spec.jsx']}})

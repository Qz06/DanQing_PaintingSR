/** Bundle the local plugin without introducing a separate application launcher. */
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { build } = createRequire(require.resolve('tsx/package.json'))('esbuild')
import { writeFile } from 'node:fs/promises'
const result = await build({ entryPoints: [new URL('./studio-client.jsx', import.meta.url).pathname], bundle: true,
  format: 'cjs', external: ['react'], loader: { '.css':'text' }, write: false, jsx: 'transform' })
await writeFile(new URL('./client.js', import.meta.url), "window.__ModuleLoader__.load({id:'@local/dsh-painting-workbench',factory(require){\nvar module={exports:{}},exports=module.exports;\n" + result.outputFiles[0].text + '\nreturn module.exports;\n}})\n')

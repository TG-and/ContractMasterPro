// English (en-US) locale bundle.
// Every module file (common.js / contract.js / ...) in this directory is auto-loaded.
import { mergeLocaleModules } from '../utils'

const modules = import.meta.glob(['./*.js', '!./index.js'], { eager: true })

export default mergeLocaleModules(modules)

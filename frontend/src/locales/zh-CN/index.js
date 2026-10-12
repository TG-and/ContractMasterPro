// 简体中文（zh-CN）语言包聚合。
// 本目录下每个模块文件（common.js / contract.js / ...）自动装载，新增模块无需改动本文件。
import { mergeLocaleModules } from '../utils'

const modules = import.meta.glob(['./*.js', '!./index.js'], { eager: true })

export default mergeLocaleModules(modules)

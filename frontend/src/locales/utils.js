/**
 * 语言包聚合工具 —— 深度合并多个模块语言包。
 * 新增语言只需在 locales/ 下新增一个目录（含 index.js）并在 locales/index.js 注册。
 */

function isPlainObject(value) {
  return Object.prototype.toString.call(value) === '[object Object]'
}

/**
 * 递归合并对象（后者覆盖前者的同名叶子节点）。
 * @param {...object} sources
 * @returns {object}
 */
export function deepMerge(...sources) {
  const result = {}
  for (const source of sources) {
    if (!source) continue
    for (const [key, value] of Object.entries(source)) {
      if (isPlainObject(value) && isPlainObject(result[key])) {
        result[key] = deepMerge(result[key], value)
      } else if (isPlainObject(value)) {
        result[key] = deepMerge({}, value)
      } else {
        result[key] = value
      }
    }
  }
  return result
}

/**
 * 收集 import.meta.glob 的结果并合并为一个语言包对象。
 * @param {Record<string, { default: object }>} modules
 * @returns {object}
 */
export function mergeLocaleModules(modules) {
  return deepMerge(...Object.values(modules).map((mod) => mod && mod.default).filter(Boolean))
}

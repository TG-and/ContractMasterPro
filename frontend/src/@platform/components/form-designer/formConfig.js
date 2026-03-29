export const fieldTypes = [
  { type: 'input', label: '单行文本', icon: '📝' },
  { type: 'textarea', label: '多行文本', icon: '📄' },
  { type: 'number', label: '数字', icon: '🔢' },
  { type: 'select', label: '下拉选择', icon: '📋' },
  { type: 'radio', label: '单选', icon: '⭕' },
  { type: 'checkbox', label: '多选', icon: '☑️' },
  { type: 'date', label: '日期', icon: '📅' },
  { type: 'datetime', label: '日期时间', icon: '🕐' },
  { type: 'currency', label: '金额', icon: '💰' },
  { type: 'switch', label: '开关', icon: '🔘' }
]

export const defaultFieldProps = {
  input: { placeholder: '请输入', maxLength: 200 },
  textarea: { placeholder: '请输入', maxLength: 1000, rows: 4 },
  number: { min: 0, step: 1 },
  select: { placeholder: '请选择' },
  date: { placeholder: '请选择日期' },
  currency: { precision: 2 },
  switch: {}
}
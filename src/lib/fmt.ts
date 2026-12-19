/** fill('Hi {name}', {name: 'Wanjiru'}) -> 'Hi Wanjiru' */
export const fill = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`))

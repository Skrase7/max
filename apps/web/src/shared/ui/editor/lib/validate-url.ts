export function validateUrl(value: string): string | null {
  const input = value.trim()
  if (!input || /^[/?#]/.test(input) || /[\s\\]/.test(input)) return null

  const hasProtocol = /^[a-z][\w+.-]*:/i.test(input)
  if (hasProtocol && !/^https?:\/\/[^/]/i.test(input)) return null

  const url = URL.parse(hasProtocol ? input : `https://${input}`)
  if (!url || url.username || url.password) return null

  return url.href
}

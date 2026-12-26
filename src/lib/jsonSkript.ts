// Inert application/json and application/ld+json data inside HTML script elements.
// JSON escaping alone does not prevent the HTML parser from seeing a closing script tag.
// Escape every literal less-than character; JSON.parse restores the original value.
export function jsonSkript(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined) throw new TypeError('JSON script data must be serializable');
  return json.replace(/</g, '\\u003c');
}

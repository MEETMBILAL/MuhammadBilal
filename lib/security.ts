/** JSON for inline <script type="application/ld+json">: escapes characters that could close the tag or break parsing. */
export const safeJson = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

/** Strips HTML tags, control characters and CR/LF header-injection vectors. `multiline` keeps normal newlines (message body). */
export function sanitizeText(input: string, multiline = false) {
  let s = input.normalize("NFKC").replace(/<[^>]*>?/g, "").replace(/&(lt|gt|#\d+|#x[0-9a-f]+);?/gi, "");
  s = multiline ? s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n") : s.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ");
  return s.trim();
}

export const clientIp = (h: Headers) => h.get("x-real-ip") ?? h.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

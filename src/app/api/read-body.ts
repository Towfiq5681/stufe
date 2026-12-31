// Enforce the same byte budget for streamed requests without Content-Length.
export async function readBody(
  request: Request,
  maxBytes: number,
  maxChars = maxBytes,
) {
  if (Number(request.headers.get("content-length")) > maxBytes)
    throw Error("Body too large");
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let body = "";
  let bytes = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return body + decoder.decode();
      bytes += value.byteLength;
      if (bytes > maxBytes) throw Error("Body too large");
      body += decoder.decode(value, { stream: true });
      if (body.length > maxChars) throw Error("Body too large");
    }
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

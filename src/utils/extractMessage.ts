/**
 * Pulls a human-readable message out of an Axios error, regardless of what
 * field name the backend uses (message, error, msg, errors[]) or whether
 * it's nested. Falls back to the given default, but always includes the
 * HTTP status when we have one so errors are diagnosable from the toast
 * alone instead of just Axios's generic "Request failed with status code
 * 400" text.
 */
export function extractMessage(err: any, fallback: string): string {
  const res = err?.response;
  const body = res?.data;
  const status = res?.status;

  let detail: string | undefined;

  if (typeof body === "string" && body.trim()) {
    detail = body;
  } else if (body && typeof body === "object") {
    if (typeof body.message === "string") detail = body.message;
    else if (typeof body.error === "string") detail = body.error;
    else if (typeof body.msg === "string") detail = body.msg;
    else if (Array.isArray(body.errors) && body.errors.length) {
      detail = body.errors.map((e: any) => (typeof e === "string" ? e : e?.message)).filter(Boolean).join(", ");
    } else if (body.errors && typeof body.errors === "object") {
      detail = Object.values(body.errors).flat().filter(Boolean).join(", ");
    }
  }

  if (!detail && err?.message && !/request failed with status code/i.test(err.message)) {
    detail = err.message;
  }

  if (detail) {
    return status ? `${detail} (${status})` : detail;
  }

  return status ? `${fallback} (server said: HTTP ${status})` : fallback;
}

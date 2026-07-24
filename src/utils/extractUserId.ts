/**
 * Backends return the newly created/loaded user's id under all sorts of
 * field names and nesting levels. This checks every shape we've seen so a
 * missing/renamed field never silently leaves userId empty downstream
 * (which is what caused "user id cannot be empty" on the OTP step).
 */
export function extractUserId(data: any): string | undefined {
  if (!data || typeof data !== "object") return undefined;

  return (
    data.userId ||
    data.user?._id ||
    data.user?.id ||
    data._id ||
    data.id ||
    data.data?.userId ||
    data.data?._id ||
    data.data?.id ||
    data.data?.user?._id ||
    data.data?.user?.id ||
    undefined
  );
}

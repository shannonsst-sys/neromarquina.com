import { handleLegacyRequest } from "./legacy-gone.js";

export function onRequest(context) {
  return handleLegacyRequest(context.request, () => context.next());
}

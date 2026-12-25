/**
 * The id a person's saved data is filed under. Normally their Clerk user id.
 * Moving users to Clerk's production instance gives each a new id and keeps
 * the old one as `externalId`; their data stays under the old one, so it is
 * found again after the move. Only the server can set `externalId`, so nobody
 * can point their account at someone else's data.
 */
export function accountIdOf(user) {
  return /^user_[A-Za-z0-9]+$/.test(user?.externalId ?? "") ? user.externalId : (user?.id ?? null);
}

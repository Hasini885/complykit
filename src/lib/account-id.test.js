import assert from "node:assert/strict";
import test from "node:test";

import { accountIdOf } from "@/lib/account-id";

test("data is filed under the user's id, or their id from before the move to production", () => {
  assert.equal(accountIdOf({ id: "user_new1", externalId: null }), "user_new1");
  assert.equal(accountIdOf({ id: "user_new1", externalId: "user_old1" }), "user_old1");
  assert.equal(accountIdOf(null), null);
});

test("an external id that is not a Clerk user id is never used as a file name", () => {
  for (const bad of ["", "crm-42", "user_../user_x", "user_a/b"]) {
    assert.equal(accountIdOf({ id: "user_new1", externalId: bad }), "user_new1", bad);
  }
});

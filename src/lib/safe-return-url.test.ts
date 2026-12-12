import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isAllowedAppUrl } from "./safe-return-url";

describe("isAllowedAppUrl", () => {
  it("allows the app's own domains", () => {
    assert.equal(isAllowedAppUrl("https://jaqtryp.com/credits?paid=1"), true);
    assert.equal(isAllowedAppUrl("https://jaqtryp-com.lovable.app/checkout/return?session_id={CHECKOUT_SESSION_ID}"), true);
  });
  it("rejects other sites", () => {
    assert.equal(isAllowedAppUrl("https://evil.example/phish"), false);
    assert.equal(isAllowedAppUrl("https://jaqtryp.com.evil.example/"), false);
    assert.equal(isAllowedAppUrl("javascript:alert(1)"), false);
  });
});

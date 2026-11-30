import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { ENTRY_CONTEXT_KEY, saveEntryContext, readEntryContext, onboardingDestination } from "./onboarding-context";

const localStorage = new Map<string, string>();
const sessionStorage = new Map<string, string>();
const storage = (map: Map<string, string>) => ({ getItem: (key: string) => map.get(key) ?? null, setItem: (key: string, value: string) => map.set(key, value), removeItem: (key: string) => map.delete(key) });
Object.defineProperty(globalThis, "window", { value: { localStorage: storage(localStorage), sessionStorage: storage(sessionStorage) }, configurable: true });

describe("contextual login destination", () => {
  beforeEach(() => { localStorage.clear(); sessionStorage.clear(); });
  it("sends an existing account to dashboard after a shared link", () => {
    saveEntryContext({ intent: "itinerary", ref: "FIRST" });
    assert.equal(onboardingDestination({ created_at: "2026-01-01T00:00:00Z" }), "/dashboard");
    assert.equal(readEntryContext()?.ref, "FIRST");
    assert.equal(sessionStorage.has("jq_post_login_dest"), false);
  });
  it("keeps contextual setup for an account created after entering", () => {
    localStorage.set(ENTRY_CONTEXT_KEY, JSON.stringify({ intent: "itinerary", enteredAt: "2026-11-30T09:00:00Z" }));
    assert.equal(onboardingDestination({ created_at: "2026-11-30T09:01:00Z" }), "/onboarding");
  });
  it("does not force setup for legacy markers without an entry time", () => {
    localStorage.set(ENTRY_CONTEXT_KEY, JSON.stringify({ intent: "itinerary" }));
    assert.equal(onboardingDestination({ created_at: "2026-01-01T00:00:00Z" }), "/dashboard");
  });
  it("preserves first-touch referral and capture time on subsequent links", () => {
    saveEntryContext({ intent: "itinerary", ref: "FIRST" });
    const captured = readEntryContext()?.enteredAt;
    saveEntryContext({ intent: "travel_budget", ref: "SECOND" });
    assert.equal(readEntryContext()?.ref, "FIRST");
    assert.equal(readEntryContext()?.enteredAt, captured);
  });
});
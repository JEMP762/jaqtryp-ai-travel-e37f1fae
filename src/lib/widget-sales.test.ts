import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isMonetized, widgetSalesUnavailable } from "./widget-sales";

describe("widget sale protection", () => {
  it("keeps an old enabled sale protected without a Mercado Pago connection", () => {
    const oldSale = { monetization_enabled: true, itinerary_price: 39, mercadopago_connected: false };
    assert.equal(isMonetized(oldSale), true);
    assert.equal(widgetSalesUnavailable(oldSale), true);
  });
  it("keeps disabled links free", () => {
    const free = { monetization_enabled: false, itinerary_price: null, mercadopago_connected: false };
    assert.equal(isMonetized(free), false);
    assert.equal(widgetSalesUnavailable(free), false);
  });
  it("allows connected paid links and blocks enabled sales without a valid price", () => {
    assert.equal(widgetSalesUnavailable({ monetization_enabled: true, itinerary_price: 39, mercadopago_connected: true }), false);
    assert.equal(widgetSalesUnavailable({ monetization_enabled: true, itinerary_price: null, mercadopago_connected: true }), true);
  });
});
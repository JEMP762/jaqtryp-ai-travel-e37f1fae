import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getAirlineBooking } from "./airline-links";

describe("airline booking links", () => {
  it("opens the official website for a mapped airline", () => {
    assert.deepEqual(getAirlineBooking({ name: "LATAM Airlines", iata_code: "LA" }), {
      iataCode: "LA",
      name: "LATAM Airlines",
      url: "https://www.latamairlines.com/br/pt",
    });
    assert.equal(getAirlineBooking({ iata_code: "G3" })?.url, "https://www.voegol.com.br/");
    assert.equal(getAirlineBooking({ iata_code: "AD" })?.url, "https://www.voeazul.com.br/");
  });

  it("accepts lowercase airline codes returned by external data", () => {
    assert.equal(getAirlineBooking({ iata_code: "tp" })?.name, "TAP Air Portugal");
  });

  it("does not invent a direct link for an unknown or missing airline", () => {
    assert.equal(getAirlineBooking({ name: "Companhia sem site mapeado", iata_code: "ZZ" }), null);
    assert.equal(getAirlineBooking({ name: "Companhia sem código" }), null);
    assert.equal(getAirlineBooking(null), null);
  });
});

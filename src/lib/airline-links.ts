export type AirlineBooking = {
  iataCode: string;
  name: string;
  url: string;
};

const AIRLINES: Record<string, AirlineBooking> = {
  LA: { iataCode: "LA", name: "LATAM", url: "https://www.latamairlines.com/br/pt" },
  JJ: { iataCode: "JJ", name: "LATAM", url: "https://www.latamairlines.com/br/pt" },
  G3: { iataCode: "G3", name: "GOL", url: "https://www.voegol.com.br/" },
  AD: { iataCode: "AD", name: "Azul", url: "https://www.voeazul.com.br/" },
  AA: { iataCode: "AA", name: "American Airlines", url: "https://www.aa.com/homePage.do?locale=pt_BR" },
  UA: { iataCode: "UA", name: "United Airlines", url: "https://www.united.com/pt/br" },
  DL: { iataCode: "DL", name: "Delta Air Lines", url: "https://www.delta.com/br/pt" },
  TP: { iataCode: "TP", name: "TAP Air Portugal", url: "https://www.flytap.com/pt-br" },
  BA: { iataCode: "BA", name: "British Airways", url: "https://www.britishairways.com/" },
  AF: { iataCode: "AF", name: "Air France", url: "https://wwws.airfrance.com.br/" },
  KL: { iataCode: "KL", name: "KLM", url: "https://www.klm.com.br/" },
  LH: { iataCode: "LH", name: "Lufthansa", url: "https://www.lufthansa.com/br/pt/homepage" },
  IB: { iataCode: "IB", name: "Iberia", url: "https://www.iberia.com/br/" },
  UX: { iataCode: "UX", name: "Air Europa", url: "https://www.aireuropa.com/br/pt/home" },
  AZ: { iataCode: "AZ", name: "ITA Airways", url: "https://www.ita-airways.com/pt_br" },
  LX: { iataCode: "LX", name: "SWISS", url: "https://www.swiss.com/br/pt/homepage" },
  OS: { iataCode: "OS", name: "Austrian Airlines", url: "https://www.austrian.com/br/pt/homepage" },
  SN: { iataCode: "SN", name: "Brussels Airlines", url: "https://www.brusselsairlines.com/br/pt" },
  EK: { iataCode: "EK", name: "Emirates", url: "https://www.emirates.com/br/portuguese/" },
  QR: { iataCode: "QR", name: "Qatar Airways", url: "https://www.qatarairways.com/pt-br/homepage.html" },
  TK: { iataCode: "TK", name: "Turkish Airlines", url: "https://www.turkishairlines.com/pt-br/" },
  AC: { iataCode: "AC", name: "Air Canada", url: "https://www.aircanada.com/br/pt/aco/home.html" },
  AV: { iataCode: "AV", name: "Avianca", url: "https://www.avianca.com/br/pt/" },
  CM: { iataCode: "CM", name: "Copa Airlines", url: "https://www.copaair.com/pt-br" },
  AR: { iataCode: "AR", name: "Aerolíneas Argentinas", url: "https://www.aerolineas.com.ar/pt-br" },
  AM: { iataCode: "AM", name: "Aeroméxico", url: "https://aeromexico.com/pt-br/" },
  ET: { iataCode: "ET", name: "Ethiopian Airlines", url: "https://www.ethiopianairlines.com/aa/pt" },
  SA: { iataCode: "SA", name: "South African Airways", url: "https://www.flysaa.com/" },
  QF: { iataCode: "QF", name: "Qantas", url: "https://www.qantas.com/br/pt.html" },
  NZ: { iataCode: "NZ", name: "Air New Zealand", url: "https://www.airnewzealand.com.br/" },
  SQ: { iataCode: "SQ", name: "Singapore Airlines", url: "https://www.singaporeair.com/pt_BR/br/home" },
  JL: { iataCode: "JL", name: "Japan Airlines", url: "https://www.jal.co.jp/jp/pt/" },
  NH: { iataCode: "NH", name: "ANA", url: "https://www.ana.co.jp/pt/br/" },
};

export function getAirlineBooking(airline?: { name?: string; iata_code?: string } | null): AirlineBooking | null {
  const code = airline?.iata_code?.trim().toUpperCase();
  if (!code) return null;
  const booking = AIRLINES[code];
  if (!booking) return null;
  return { ...booking, name: airline?.name?.trim() || booking.name };
}

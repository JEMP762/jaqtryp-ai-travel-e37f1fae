export type WidgetSales = {
  monetization_enabled: boolean;
  itinerary_price: number | null;
  mercadopago_connected: boolean;
};

export function isMonetized(widget: WidgetSales) {
  return widget.monetization_enabled;
}

export function widgetSalesUnavailable(widget: WidgetSales) {
  return isMonetized(widget) && (!widget.mercadopago_connected || !widget.itinerary_price || widget.itinerary_price <= 0);
}
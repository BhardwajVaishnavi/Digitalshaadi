/** Name of the HttpOnly cookie that holds an order's secret key (set by the middleware). */
export const orderCookieName = (orderId: string) => `dsc_order_${orderId}`;

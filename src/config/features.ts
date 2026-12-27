/**
 * Launch switches.
 *
 * PAYMENTS_ENABLED stays false until a payment provider (e.g. Chapa) is
 * connected and a server confirms each payment. While it is false:
 * - paid plans show as "coming soon" and can't be activated,
 * - a deal is a free reservation: the buyer pays the seller in person,
 * - courier delivery is hidden, because no delivery service is connected.
 */
export const PAYMENTS_ENABLED = import.meta.env.VITE_PAYMENTS_ENABLED === 'true';

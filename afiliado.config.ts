/**
 * ÚNICO arquivo que o afiliado (ou a IA dele) precisa editar.
 *
 * Cole o link do checkout e o ID do Pixel do Meta.
 * Depois é só publicar (Vercel).
 */
export const checkoutUrl =
  process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim() ||
  "COLE_AQUI_O_LINK_DO_SEU_CHECKOUT";

export const metaPixelId =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ||
  "COLE_AQUI_O_ID_DO_SEU_PIXEL";

export const isCheckoutConfigured = /^https?:\/\//i.test(checkoutUrl);
export const isPixelConfigured = /^\d{5,}$/.test(metaPixelId);

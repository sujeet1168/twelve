export const DEFAULT_WHATSAPP_PHONE = "919876543210";

export interface StorefrontConfig {
  whatsappPhone: string;
}

/**
 * Resolves public storefront configuration from environment variables at server
 * render time so portable builds can override ordering routing without rebuilding.
 */
export function resolveStorefrontConfig(
  env: Record<string, string | undefined> = process.env,
): StorefrontConfig {
  const rawPhone =
    env.WHATSAPP_PHONE?.trim() ||
    env.NEXT_PUBLIC_WHATSAPP_PHONE?.trim() ||
    DEFAULT_WHATSAPP_PHONE;

  const normalizedPhone = rawPhone.replace(/[^\d]/g, "");

  return {
    whatsappPhone: normalizedPhone.length > 0 ? normalizedPhone : DEFAULT_WHATSAPP_PHONE,
  };
}

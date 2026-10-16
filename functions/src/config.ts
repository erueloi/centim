import { defineSecret } from "firebase-functions/params";

/** URL base de l'API d'Enable Banking (sandbox i producció comparteixen host). */
export const EB_API_BASE_URL = "https://api.enablebanking.com";

/** Regió europea (RGPD + latència). Totes les Functions es despleguen aquí. */
export const REGION = "europe-west1";

/**
 * Redirect per defecte (producció web). L'app pot demanar-ne una altra (p.ex.
 * http://localhost:5000/bank-callback en dev), sempre validada contra allowlist.
 */
export const REDIRECT_URL = "https://centim-162bd.web.app/bank-callback";

/**
 * Valida el redirect_url demanat per l'app per evitar open-redirects: només
 * el domini de hosting o localhost, i sempre path /bank-callback. Retorna el
 * default si no se'n demana cap; llança si se'n demana un de no permès.
 */
export function resolveRedirectUrl(requested?: string): string {
  if (!requested) return REDIRECT_URL;
  try {
    const u = new URL(requested);
    const hostOk =
      u.hostname === "centim-162bd.web.app" ||
      u.hostname === "localhost" ||
      u.hostname === "127.0.0.1";
    const schemeOk =
      u.protocol === "https:" ||
      u.hostname === "localhost" ||
      u.hostname === "127.0.0.1";
    if (hostOk && schemeOk && u.pathname === "/bank-callback") {
      return requested;
    }
  } catch {
    // cau al throw de sota
  }
  throw new Error(`redirect_url no permès: ${requested}`);
}

/** Slug estable per al doc de connexió (p.ex. "Mock ASPSP" -> "mock-aspsp"). */
export const aspspSlug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Keyring de claus mestres AES-256 amb què es xifren en repòs les claus
 * privades d'Enable Banking de cada grup (vegeu bankAppCrypto.ts).
 * Format: {"current":"v1","keys":{"v1":"<32 bytes en base64>"}}.
 */
export const BANK_APP_MASTER_KEYRING = defineSecret("BANK_APP_MASTER_KEYRING");

/**
 * Secrets de les Functions bancàries. Les credencials d'Enable Banking són de
 * cada grup (bank_apps/{groupId}): només cal el keyring per desxifrar-les.
 */
export const BANK_FUNCTION_SECRETS = [BANK_APP_MASTER_KEYRING];

/** Callback de producció que l'aplicació de cada grup ha de tenir registrat. */
export const PRODUCTION_CALLBACK_URL = REDIRECT_URL;

/** Documents (només Admin SDK): credencials xifrades i catàleg d'ASPSP. */
export const bankAppDoc = (groupId: string) => `bank_apps/${groupId}`;
export const aspspCacheDoc = (env: string, country: string) =>
  `aspsp_cache/${env}_${country}`;

/** Tipus de PSU per a l'autorització AIS. */
export const PSU_TYPE = "personal";

/**
 * Validesa de consentiment (dies) si l'ASPSP no en publica la màxima. Si la
 * publica, es fa servir aquesta (menys un marge; vegeu startBankAuth).
 */
export const REQUESTED_CONSENT_DAYS = 90;

/** Col·lecció de consentiments bancaris personals associats als grups de l'usuari. */
export const bankConnectionsCollection = (uid: string) =>
  `users/${uid}/bank_connections`;

/** Un consentiment concret. */
export const bankConnectionDoc = (uid: string, connectionId: string) =>
  `${bankConnectionsCollection(uid)}/${connectionId}`;

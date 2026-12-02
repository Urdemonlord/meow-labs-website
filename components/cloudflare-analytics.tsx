import Script from "next/script";

/**
 * Cloudflare Web Analytics (cookieless) beacon, jalur instalasi manual.
 *
 * Beacon hanya di-render bila NEXT_PUBLIC_CFWA_TOKEN ter-set. Bila token
 * belum di-set, komponen ini tidak merender apa pun dan analitik mengandalkan
 * auto-inject dari dashboard Cloudflare (mode automatic setup).
 *
 * Token didapat dari dashboard Cloudflare: Web Analytics > Manage site >
 * salin JS snippet. Token TIDAK boleh dikarang: tanpa situs yang sudah
 * ditambahkan di dashboard, tidak ada token yang valid.
 *
 * PENTING, pilih satu jalur saja:
 * - Token ter-set di sini WAJIB dibarengi mode dashboard "Enable with JS
 *   Snippet installation" (Manage site), yang mematikan auto-inject.
 * - Bila dashboard masih automatic setup, biarkan token kosong supaya
 *   beacon hanya di-inject sekali oleh Cloudflare di edge.
 *
 * Docs: https://developers.cloudflare.com/web-analytics/get-started/
 * (bagian "Sites proxied through Cloudflare") dan
 * https://developers.cloudflare.com/web-analytics/faq/ (bagian CSP:
 * manual embed butuh connect-src ke cloudflareinsights.com).
 */
export default function CloudflareAnalytics() {
  const token = process.env.NEXT_PUBLIC_CFWA_TOKEN;

  if (!token) {
    return null;
  }

  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
      strategy="afterInteractive"
    />
  );
}

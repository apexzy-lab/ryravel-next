# Ryravel edge redirects

Cloudflare Redirect Rules on the `ryravel.com` zone provide exact HTTP 301 responses for legacy URLs. These rules run before the Ryravel Worker. The matching `next.config.mjs` redirects remain as permanent fallbacks; vinext 1.0 emits HTTP 308 for those fallbacks.

All seven Cloudflare rules are enabled, use an exact HTTPS source URL, and preserve the query string:

| Source | Destination |
| --- | --- |
| `/journeys/ex6` | `/journeys/the-complete-restoration` |
| `/journeys/ex9` | `/journeys/pure-decompression` |
| `/journeys/rn9` | `/journeys/beach-then-wilderness` |
| `/journeys/st6` | `/journeys/stillness` |
| `/journeys/st9` | `/journeys/stillness` |
| `/official-instagram` | `/newsroom` |
| `/newsroom/instagram-account-update` | `/newsroom` |

After changing routes or the Cloudflare zone, verify every response with `curl -I --max-redirs 0 https://ryravel.com/<path>`. Each must return `301 Moved Permanently` and the intended `Location` header. The rules are managed in Cloudflare Rules > Redirect Rules; a Worker deployment alone does not recreate them.

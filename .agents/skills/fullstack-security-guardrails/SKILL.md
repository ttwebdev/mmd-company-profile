---
name: fullstack-security-guardrails
description: >-
  Enforces end-to-end application security across the full stack (auth, RBAC,
  multi-tenant isolation, server-side pricing, payment webhooks, SSRF-safe
  outbound requests, file uploads, and HTTP headers). Use whenever creating or
  modifying API routes, Server Actions, auth/session logic, database queries,
  payment flows, file uploads, or external URL fetchers.
---

# Fullstack Security Guardrails

Apply these non-negotiable security controls across every backend, frontend, and infrastructure layer.

## 1. Authentication & Session Hygiene

- Hash passwords with `argon2id` (preferred) or `bcrypt` (cost >= 12). Never store plaintext or fast-hashed passwords.
- Store session tokens in `HttpOnly`, `Secure` (in production), `SameSite=Lax` cookies; never store session JWTs in `localStorage`.
- Rotate session IDs on login/privilege change and support server-side session revocation on logout, password reset, and role downgrade.
- Apply rate limiting and lockout/backoff to:
  - Login, signup, password reset, OTP verification
  - Public write / lookup endpoints
  - Tokenized webhook or sync endpoints (abusive burst protection)

## 2. Authorization & Multi-Tenant IDOR Prevention

**Every single data access must enforce authorization on the server:**

- Derive `userId`, `role`, and permitted `tenantId`/resource ownership strictly from the verified server session—never from request body, query params, or headers.
- Scope all database queries with tenant/resource ownership checks (e.g., `where: { id: recordId, ownerId: session.userId }` or verified membership table).
- Enforce explicit RBAC/ABAC checks at every API route / Server Action boundary (never rely only on hiding buttons in the UI).
- Use opaque non-sequential identifiers (UUIDv7, CUID2, or random public codes) in URLs and public lookups.
- Public self-service lookups must verify at least two factors (e.g., reference code + email/phone or signed magic link token).

## 3. Server-Side Pricing & Payment Integrity

- **Never trust client-submitted totals, prices, discounts, taxes, or order/payment status.**
- Load authoritative prices, discount/promo rules, and tax percentages from the database and compute `subtotal`, `taxAmount`, `discountAmount`, and `totalAmount` on the server.
- **Payment Webhooks (Midtrans / Xendit / Stripe / etc.)**:
  - Verify the cryptographic signature on every webhook using constant-time comparison (`crypto.timingSafeEqual`):
    - Midtrans: `SHA-512(order_id + status_code + gross_amount + SERVER_KEY)`
    - Xendit: verify `x-callback-token` against configured callback verification token
    - Stripe: verify `stripe-signature` against raw request body
  - Never mark an order/transaction `CONFIRMED` or `PAID` from a client-side redirect (`finish_url` / `success_url`). Only a verified webhook or server-to-server payment status query may transition payment state.
  - Validate that webhook `currency` and `grossAmount` match the persisted record before confirming.
  - Reject invalid state transitions (e.g., `CANCELLED`/`REFUNDED` cannot silently flip back to `CONFIRMED` without explicit admin reconciliation).

## 4. Input Validation, SQLi & XSS Prevention

- Validate all external inputs (`body`, `params`, `searchParams`, webhooks, env vars) using strict **Zod** schemas:
  - Enforce explicit max lengths, numeric ranges, enum values, and valid date formats.
  - Strip unknown fields so mass-assignment attacks (`role: "ADMIN"`, `status: "PAID"`) are impossible.
- **SQL Injection**: Use parameterized ORM/query builder APIs (e.g., Prisma) exclusively. If raw SQL is needed (e.g., `SELECT ... FOR UPDATE`), use tagged `prisma.$queryRaw\`...\`` with bound parameters—never string concatenation or `$queryRawUnsafe` with user input.
- **XSS**:
  - Never use `dangerouslySetInnerHTML` with unsanitized user or external content.
  - Set security headers in middleware/config:
    - `Content-Security-Policy` (restrict scripts, frames, form actions)
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: DENY`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy` (disable unused camera/mic/geo)
    - `Strict-Transport-Security` (HSTS in production HTTPS)

## 5. SSRF Protection (External URLs & Webhooks)

Whenever the server fetches user-supplied or external URLs, guard against SSRF:
1. Allow only `https://` URLs (reject `http://`, `file://`, `gopher://`, credentials in URL).
2. Resolve the hostname DNS and reject any private/reserved IP ranges before connecting:
   - Loopback (`127.0.0.0/8`, `::1`)
   - Private RFC1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7`)
   - Link-local / Cloud metadata (`169.254.0.0/16`, `fe80::/10`)
3. Disable automatic redirects or re-validate every redirect target against the same IP/scheme checks.
4. Enforce strict connect/read timeouts (<= 10s) and response byte limits.

## 6. File Uploads, Secrets & PII Hygiene

- **Uploads**:
  - Validate file extension, MIME type, **and** magic bytes; cap file size (e.g., 5 MB).
  - Generate random storage filenames (never use raw user filenames or allow path traversal `../`).
  - Re-encode/strip EXIF metadata from images when possible; store sensitive documents (IDs, payment proofs, private files) privately with signed short-lived access, never in public `/uploads`.
- **Secrets & Logs**:
  - Never commit `.env`, API keys, DB passwords, or webhook secrets; maintain `.env.example` with placeholders only.
  - Redact sensitive fields (`password`, `token`, `authorization`, `cookie`, `idNumber`, `cardNumber`) from structured logs and error responses.
  - Return generic error messages to clients in production; log stack traces only server-side.

## 7. Pre-Merge Security Checklist

- [ ] Every protected route checks session + tenant/resource ownership + role.
- [ ] Every mutation validates input with Zod and ignores untrusted price/status fields.
- [ ] Payment webhook verifies signature with `timingSafeEqual` + matches amount/currency.
- [ ] Outbound HTTP fetches enforce SSRF IP blocking + timeouts.
- [ ] No raw SQL interpolation, no unsanitized HTML injection, no leaked secrets or PII in logs/responses.


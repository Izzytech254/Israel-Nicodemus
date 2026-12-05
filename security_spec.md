# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants
1. Default-deny catch-all rule (`match /{document=**} { allow read, write: if false; }`) blocks all unlisted paths and operations.
2. `/portfolioMetrics/{metricId}`:
   - Only `metricId == 'hero'` (matching `^[a-zA-Z0-9_-]{1,128}$`) is accessible.
   - `list` and `delete` are strictly forbidden (`false`) to prevent scraping or counter deletion.
   - `create` only initializes `count == 1` with `updatedAt == request.time` and exact keys `['count', 'updatedAt']`.
   - `update` only changes `['count', 'updatedAt']`, preserves `count >= 0` as an `int`, restricts step changes strictly to `+1` or `-1`, and enforces `updatedAt == request.time`.
3. `/portfolioLikes/{visitorId}`:
   - `visitorId` must match `^[a-zA-Z0-9_-]{8,64}$`.
   - `list` and `update` are strictly forbidden (`false`) so visitors cannot enumerate other visitors or mutate timestamps.
   - `create` requires exact keys `['visitorId', 'createdAt']`, `incoming().visitorId == visitorId`, and `createdAt == request.time`.
4. `/test/connection`:
   - Read-only `get` connectivity probe for startup validation; all writes denied.

## 2. The "Dirty Dozen" Payloads (Expected `PERMISSION_DENIED`)
1. `list` on `/portfolioMetrics` (collection enumeration attack).
2. `list` on `/portfolioLikes` (visitor enumeration attack).
3. `create` on `/portfolioMetrics/other` (arbitrary document ID outside `'hero'`).
4. `create` on `/portfolioMetrics/hero` with `{ count: 500, updatedAt: serverTimestamp() }` (inflated initial count).
5. `update` on `/portfolioMetrics/hero` with `{ count: 999, updatedAt: serverTimestamp() }` (step > 1).
6. `update` on `/portfolioMetrics/hero` with `{ count: -1, updatedAt: serverTimestamp() }` (negative count).
7. `update` on `/portfolioMetrics/hero` with `{ count: 2, updatedAt: serverTimestamp(), admin: true }` (shadow field injection).
8. `update` on `/portfolioMetrics/hero` with client-forged past `updatedAt` timestamp.
9. `delete` on `/portfolioMetrics/hero` (counter destruction).
10. `create` on `/portfolioLikes/bad..id` (invalid characters / path poisoning).
11. `create` on `/portfolioLikes/visitor_123456` with mismatched `visitorId: 'other_999999'`.
12. `update` on `/portfolioLikes/visitor_123456` attempting to mutate `createdAt` or inject extra fields.

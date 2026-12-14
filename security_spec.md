# SmartPlanner Security Specification

## 1. Data Invariants
- Every `/members/{userId}` document belongs strictly to the verified authenticated user (`request.auth.uid == userId && request.auth.token.email_verified == true`).
- `uid` and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
- `/members/{userId}/bookings/{bookingId}` requires an existing parent `/members/{userId}` document and `uid == userId == request.auth.uid`.
- No user can read, list, create, update, or delete another user's `/members/{otherUid}` document or bookings.

## 2. Adversarial Payloads Checked
1. Unauthenticated read/write to `/members/{uid}`.
2. Unverified email (`email_verified: false`) attempting write to `/members/{uid}`.
3. Cross-user `get` or `list` on `/members/{otherUid}` or `/members/{otherUid}/bookings`.
4. Identity spoofing (`uid: "otherUser"` on create).
5. Shadow field injection (`isAdmin: true`, `role: "admin"`, `credits: 9999`) on create or update.
6. Client-forged `createdAt` or `updatedAt` timestamp not equal to `request.time`.
7. Mutating immutable `uid` or `createdAt` on profile update.
8. Oversized string DoS (`displayName.size() > 60`, `email.size() > 120`, `phone.size() > 30`).
9. Malicious path ID (`bookingId` containing spaces or >128 chars).
10. Orphaned booking write when `/members/{uid}` parent document does not exist.
11. Unbounded `list` query without owner enforcement.
12. Modifying an immutable booking receipt via `update`.

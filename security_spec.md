# Security Specification — Prabhu Krupa Enterprise Firestore

## 1. Data Invariants
1. Every document in `/inquiries/{inquiryId}` must carry a valid `id` matching `{inquiryId}` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars) and an `ownerUid` strictly equal to `request.auth.uid`.
2. Unauthenticated users or users without `request.auth.token.email_verified == true` cannot read or write `/inquiries`.
3. Every string field is strictly type-checked and length-bounded (`fullName <= 120`, `company <= 160`, `phone <= 32`, `email <= 160`, `serviceName <= 160`, `message <= 2000`) with exact key allowlisting (`hasAll` + `hasOnly`).
4. `createdAt` and `updatedAt` must equal `request.time` on creation; `id`, `ownerUid`, and `createdAt` are immutable on updates.
5. Newly created inquiries must start in `status == 'new'`.
6. Once `status == 'closed'`, non-admin users cannot modify the inquiry.
7. List queries require `resource.data.ownerUid == request.auth.uid` or verified admin (`arifhussain.ess@gmail.com`).

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Create**: Create `/inquiries/inq-1` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Create**: Create `/inquiries/inq-1` with `email_verified: false` -> `PERMISSION_DENIED`.
3. **Identity Spoofing**: Create `/inquiries/inq-1` with `ownerUid: "other-uid"` != `request.auth.uid` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Create `/inquiries/inq-1` including extra field `isApproved: true` -> `PERMISSION_DENIED`.
5. **Status Skipping on Create**: Create `/inquiries/inq-1` with `status: "quoted"` instead of `"new"` -> `PERMISSION_DENIED`.
6. **Fake Client Timestamp**: Create `/inquiries/inq-1` with `createdAt` set to a past client timestamp != `request.time` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Create `/inquiries/bad..id..with..2000..chars` -> `PERMISSION_DENIED`.
8. **Payload Bloat (Denial of Wallet)**: Create `/inquiries/inq-1` with `message` exceeding 2000 characters -> `PERMISSION_DENIED`.
9. **PII Cross-User Get**: Non-admin authenticated user reads `/inquiries/other-user-inq` -> `PERMISSION_DENIED`.
10. **Unscoped List Scraping**: Non-admin user runs `getDocs(collection(db, 'inquiries'))` without `where('ownerUid', '==', uid)` -> `PERMISSION_DENIED`.
11. **Admin Email Spoof**: User with `email: "arifhussain.ess@gmail.com"` and `email_verified: false` attempts to list all inquiries -> `PERMISSION_DENIED`.
12. **Terminal State & Field Tampering**: Owner attempts to update `message` or `ownerUid` on an existing inquiry, or modify a `closed` inquiry -> `PERMISSION_DENIED`.

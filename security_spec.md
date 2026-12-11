# Vidhi Chambers Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Every unmatched path is denied (`allow read, write: if false`).
2. **Confidential Client PII Isolation**: Documents in `/enquiries/{enquiryId}` contain client PII (`fullName`, `email`, `phone`, `city`, `message`). Public visitors may ONLY `create` an enquiry with `status == 'new'`, `adminNotes == ''`, `bciAcknowledged == true`, and server timestamps (`request.time`). Reading, listing, updating, or deleting enquiries is strictly restricted to verified admins (`isAdmin()`).
3. **BCI Compliance Gate**: Advocates in `/advocates/{advocateId}` with `verifiedForPublication == false`, and draft `services`, `articles`, or `caseStudies` (`status == 'draft'`) are hidden from public `get` and `list` queries (`isAdmin()` only).
4. **Admin RBAC Integrity**: Only verified users (`email_verified == true`) matching the bootstrapped admin email (`arunkumarmarketonic@gmail.com`) or an active `/admins/{uid}` record can perform admin writes. Non-admin users cannot self-assign admin roles in `/admins/{userId}`.
5. **Referential & Path Consistency**: Every document's internal `id` field must equal its Firestore document ID (`isValidId`), and every `LegalService` must reference an existing (or batch-created) category in `/categories/{categoryId}`.
6. **Temporal Integrity & Immutability**: `createdAt` and `updatedAt` are validated against `request.time`; `createdAt`, `id`, and enquiry client fields are immutable after creation.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **PII Snooping (`enquiries` list/get)**: Unauthenticated or non-admin signed-in user executes `getDocs(collection(db, 'enquiries'))` -> **DENIED**.
2. **Pre-approved Enquiry Status Spoof (`enquiries` create)**: Visitor submits `{ ..., status: 'responded', adminNotes: 'Approved' }` -> **DENIED** (`status == 'new' && adminNotes == ''`).
3. **Shadow Field Injection (`enquiries` create)**: Visitor adds `{ ..., isVerified: true, priority: 'vip' }` -> **DENIED** (`keys().hasOnly(...)`).
4. **Client Timestamp Forgery (`enquiries` create)**: Visitor submits `createdAt: '2020-01-01T00:00:00Z'` instead of `serverTimestamp()` -> **DENIED** (`createdAt == request.time`).
5. **BCI Disclaimer Bypass (`enquiries` create)**: Visitor submits `bciAcknowledged: false` -> **DENIED**.
6. **Privilege Escalation (`admins` create)**: Non-admin signed-in user writes `/admins/<theirUid>` with `{ role: 'admin', active: true }` -> **DENIED**.
7. **Unverified Email Admin Spoof**: Attacker signs in with `email_verified: false` -> **DENIED** by `isVerifiedUser()`.
8. **Draft Content Leak (`services` list)**: Unauthenticated user queries `services` without `where('status', '==', 'published')` -> **DENIED** by query enforcer.
9. **Unverified Advocate Leak (`advocates` list)**: Unauthenticated user queries `advocates` with `where('verifiedForPublication', '==', false)` -> **DENIED**.
10. **ID Poisoning (`services` create)**: Admin or user attempts write to `/services/invalid$id!with*spaces` or 500-char ID -> **DENIED** by `isValidId()`.
11. **Enquiry Client Record Tampering (`enquiries` update)**: Admin attempts to alter `message` or `fullName` during status update -> **DENIED** by `affectedKeys().hasOnly(['status', 'adminNotes', 'updatedAt'])`.
12. **Resource Exhaustion / Oversized Array (`services` create)**: Payload contains 50 items in `relevantLegalInfo` or a 10KB `shortDescription` -> **DENIED** by size bounds.

# Service interface: plan (draft)

**Goal:** the technical service team keeps a minimal equipment register, sees which devices are due for free service, and runs job cards from device intake to signed handover.
**Users:** service technicians (`service.edit`), branch heads (`service.view`). Subdomain: `service.<domain>` (name OPEN).
**Brief refs:** §9. Service calls on the separate landline are entered as **technical service leads** in the Enquiry interface and followed up in Operations.
**Status: draft.** Fixed after the POC's input (5 Dec).

## Business rules (from the brief)

| Equipment | Within 24 months of sale | After 24 months |
|---|---|---|
| Sold by Life Plus | Free service every 6 months (at 6, 12, 18, 24 months) | Paid: ₹600 (CPAP/BiPAP) |
| Bought from another supplier | — | ₹1,500 (CPAP/BiPAP) |

Other device types: OPEN Q12. Spare parts are added to the service charge. The register is **not** the stock module.

## Screens (draft)

### 1. Service due
Free services due this month and overdue, from the schedule generated at each sale. Columns: patient, phone, device, serial, due date, sequence (1–4). Actions: call, **Prepare WhatsApp** (service due message), "Create job card".

### 2. Equipment register
Search by serial, patient, phone. Life Plus equipment is created automatically from sales (Operations). "Add equipment" for devices from other suppliers: serial, device type, model, patient.

### 3. New job card (device brought to the office)
Patient (search or add), device (pick from register or add), received on, faults found.

### 4. Job card detail
Work done, spare parts (part, qty, amount), charge (calculated from the rules above; overriding it needs a reason), status: received → in progress → ready → delivered. **Upload signed copy** (patient checks and signs at handover). Prepare WhatsApp "device ready".

## API calls (planned, defined after 5 Dec)
`GET /api/service/due`, `GET/POST /api/equipment`, `GET /api/equipment/:id`, `POST /api/service/jobs`, `GET/PATCH /api/service/jobs/:id`, `POST /api/documents` (job_card_signed), `POST /api/messages/prepare`.

## Business input needed (from POC, by 5 Dec)
- Q4d: free service counted from sale date or delivery date
- Q12: prices for other device types
- Job card fields and the printed format (the printout is prepared outside and uploaded signed)
- Are job card numbers needed (sequence per branch)?

## Status
- [x] Skeleton: login, layout, typed API client, access check
- [x] Draft plan
- [ ] Plan frozen after POC input
- [ ] Screens 1–4
- [ ] Two-branch access test

## Changelog
| Date | Change | By |
|---|---|---|
| 28 Nov 2026 | Repo created with skeleton and draft plan | Sarthak + Claude Code |

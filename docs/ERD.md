# Entity Relationship Diagram

## Core Entities

```
USERS (users)
├── id (UUID, PK)
├── email (unique)
├── first_name, last_name
├── phone, national_id
├── role (admin|police|driver|emergency|transport|public)
├── avatar
├── is_active, is_email_verified
└── date_joined

DRIVERS (drivers)
├── id (UUID, PK)
├── driver_id (unique, auto: DRV-00001)
├── user (FK → Users, optional)
├── first_name, last_name, national_id
├── license_number, license_category (A-E)
├── license_issue_date, license_expiry_date
├── date_of_birth, phone, email
├── address, district, blood_type
└── status (active|suspended|expired|revoked)

VEHICLES (vehicles)
├── id (UUID, PK)
├── registration_number (unique)
├── vehicle_type, make, model, year, color
├── chassis_number, engine_number
├── owner_name, owner_contact, owner_address
├── insurance_company, insurance_policy, insurance_expiry
├── inspection_date, inspection_expiry
└── status (active|suspended|stolen|deregistered)

ACCIDENTS (accidents)
├── id (UUID, PK)
├── accident_id (unique, auto: ACC-00001)
├── reported_by (FK → Users)
├── verified_by (FK → Users)
├── date, time, location, latitude, longitude
├── cause, severity (minor|moderate|serious|fatal)
├── status (pending|open|investigating|closed)
├── casualties, injuries, vehicles_involved
├── description, witness_name, witness_contact
└── police_report_number

ACCIDENT_IMAGES (accident_images)
├── id (PK)
├── accident (FK → Accidents)
├── image, caption
└── uploaded_at

VIOLATIONS (violations)
├── id (UUID, PK)
├── violation_id (unique, auto: VIO-00001)
├── issued_by (FK → Users)
├── driver_name, driver_license, plate_number
├── violation_type, location, date, time
├── fine_amount
└── status (issued|paid|appealed|cancelled)

HAZARDS (hazards)
├── id (UUID, PK)
├── hazard_id (unique, auto: HAZ-00001)
├── reported_by (FK → Users)
├── hazard_type, location, latitude, longitude
├── description, priority, status
├── confirmed (int), not_there (int)
└── assigned_to (FK → Users)

EMERGENCY_RESPONSES (emergency_responses)
├── id (UUID, PK)
├── response_id (unique, auto: EMR-00001)
├── accident (FK → Accidents, optional)
├── response_type (ambulance|fire|police|rescue)
├── location, latitude, longitude
├── status (pending|assigned|in_progress|completed)
├── assigned_to (FK → Users)
└── dispatched_at, arrived_at, completed_at

CAMPAIGNS (campaigns)
├── id (UUID, PK)
├── title, description, status
├── start_date, end_date
├── created_by (FK → Users)
├── target_audience
└── views_count

PAYMENTS (payments)
├── id (UUID, PK)
├── payment_reference (unique, auto)
├── payer (FK → Users)
├── violation (FK → Violations, optional)
├── amount, payment_method
├── status (pending|completed|failed|refunded)
└── transaction_id, paid_at

NOTIFICATIONS (notifications)
├── id (UUID, PK)
├── recipient (FK → Users)
├── title, message, notification_type
├── is_read, link
└── created_at

AUDIT_LOGS (audit_logs)
├── id (UUID, PK)
├── user (FK → Users)
├── action, model_name, object_id
├── description, ip_address
└── timestamp
```

## Key Relationships
- Users 1→N Accidents (reported_by, verified_by)
- Users 1→N Violations (issued_by)
- Users 1→N Hazards (reported_by, assigned_to)
- Users 1→N EmergencyResponses (assigned_to)
- Users 1→N Notifications (recipient)
- Users 1→N AuditLogs
- Accidents 1→N AccidentImages
- Accidents 1→1 EmergencyResponse
- Violations 1→N Payments

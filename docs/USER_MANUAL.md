# Road Safety Management System — User Manual

## Overview
The Road Safety Management System (RSMS) is a comprehensive web platform for managing road safety in Uganda. It covers accident reporting, traffic violations, driver and vehicle management, emergency response, and more.

---

## User Roles & Access

| Role                  | Key Permissions                                              |
|-----------------------|--------------------------------------------------------------|
| System Administrator  | Full access: users, settings, reports, analytics, campaigns  |
| Traffic Police Officer| Record violations, verify accidents, manage checkpoints      |
| Driver                | Register vehicle, report accidents, view violations, pay fines|
| Emergency Officer     | Receive alerts, manage dispatches, track response status     |
| Transport Company     | Manage fleet drivers and vehicles, monitor violations        |
| Public User           | Report hazards, view road conditions and safety info         |

---

## Modules

### 1. Dashboard
- Real-time statistics cards: accidents, violations, vehicles, drivers
- Charts: monthly accident trend, severity breakdown, violation types
- Accessible at `/dashboard`

### 2. Accident Management (`/accidents`)
- Report new accidents with GPS coordinates, photos, witness info
- Severity classification: Minor / Moderate / Serious / Fatal
- Police verification workflow
- Filter by severity, date range, status
- Pagination and search

### 3. Traffic Violations (`/violations`)
- Issue violation tickets with automatic fine calculation
- Types: Speeding, Drunk Driving, No License, Overloading, etc.
- Track payment status
- Filter and export

### 4. Driver Management (`/drivers`)
- Register drivers with license details and photo
- License category tracking (A–E)
- Automatic expiry alerts (within 30 days)
- Status management: Active / Suspended / Revoked

### 5. Vehicle Management (`/vehicles`)
- Register vehicles with chassis/engine numbers
- Insurance and inspection tracking
- Status monitoring
- Filter by vehicle type

### 6. Road Hazards (`/hazards`)
- Report hazards with GPS location
- Community confirmation/dismissal voting
- Priority levels: Low / Medium / High / Critical
- Auto-removal when consistently dismissed

### 7. Emergency Response (`/emergency`)
- Create emergency dispatches (Ambulance, Fire, Police, Rescue)
- Real-time status tracking: Pending → Dispatched → Arrived → Completed
- Card-based dashboard view

### 8. Payments (`/payments`)
- Record fine payments
- Multiple methods: Mobile Money, Visa, Cash, PayPal
- Confirm payments with transaction IDs
- Link payments to violations

### 9. Campaigns (`/campaigns`)
- Create road safety awareness campaigns
- Set target audience and date range
- Track view statistics
- Status: Draft / Active / Completed

### 10. Reports & Analytics (`/reports`)
- 12-month accident trend chart
- Violations by type bar chart
- Hazards breakdown
- Revenue collected
- CSV export for all datasets

### 11. Profile (`/profile`)
- Update personal information
- Change password securely

---

## Quick Start Guide

1. **Login** at `/login` with your credentials
2. The **Dashboard** shows a system overview
3. Use the **sidebar** to navigate between modules
4. Click **+ Add New / Report** buttons to create records
5. Click any **table row** to view and edit details
6. Use **Search** and **Filter** dropdowns to narrow results
7. Use **Prev / Next** buttons for pagination

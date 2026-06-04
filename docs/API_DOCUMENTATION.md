# RSMS REST API Documentation

**Base URL:** `http://localhost:8000/api/v1`  
**Authentication:** JWT Bearer Token  
**Interactive Docs:** http://localhost:8000/api/docs (Swagger UI)

---

## Authentication

### Login
```
POST /auth/login/
Body: { "email": "admin@rsms.ug", "password": "Admin@1234" }
Response: { "access": "<jwt>", "refresh": "<jwt>" }
```

### Refresh Token
```
POST /auth/token/refresh/
Body: { "refresh": "<refresh_token>" }
Response: { "access": "<new_jwt>" }
```

### Register
```
POST /auth/register/
Body: { "email", "first_name", "last_name", "phone", "password", "confirm_password", "role" }
```

### Profile
```
GET  /auth/profile/
PATCH /auth/profile/
```

### Dashboard Stats
```
GET /auth/dashboard/stats/
Response: { total_accidents, active_incidents, total_violations, registered_vehicles, ... }
```

---

## Accidents  `GET|POST /accidents/`

### Query Parameters
| Param     | Type   | Description          |
|-----------|--------|----------------------|
| search    | string | Search location/cause|
| severity  | string | minor/moderate/serious/fatal |
| status    | string | pending/open/investigating/closed |
| page      | int    | Page number          |

### Create Accident
```
POST /accidents/
Body: { date, time, location, latitude, longitude, cause, severity, casualties, injuries, vehicles_involved, description }
```

### Actions
```
POST /accidents/{id}/verify/    — Mark as verified (police)
POST /accidents/{id}/close/     — Close the case
POST /accidents/{id}/upload_image/ — Upload photo evidence
GET  /accidents/statistics/     — Get chart data
```

---

## Violations  `GET|POST /violations/`

### Create Violation
```
POST /violations/
Body: { driver_name, driver_license, plate_number, violation_type, location, date, time, fine_amount }
```

### Violation Types
`speeding | reckless | drunk | overloading | parking | no_license | phone | seatbelt | other`

### Statistics
```
GET /violations/statistics/
Response: { by_type: [...], by_status: [...], total_fines: 0 }
```

---

## Drivers  `GET|POST /drivers/`
```
GET  /drivers/expiring_soon/   — Licenses expiring in 30 days
```

## Vehicles  `GET|POST /vehicles/`

## Hazards  `GET|POST /hazards/`
```
POST /hazards/{id}/confirm/   — Confirm hazard is still there
POST /hazards/{id}/dismiss/   — Dismiss (auto-removes after 5+ dismissals)
```

## Emergency  `GET|POST /emergency/`
```
POST /emergency/{id}/dispatch/  — Assign and dispatch
POST /emergency/{id}/arrive/    — Mark as arrived
POST /emergency/{id}/complete/  — Mark as completed
```

## Payments  `GET|POST /payments/`
```
POST /payments/{id}/confirm/   — Confirm payment with transaction ID
```

## Notifications  `GET /notifications/`
```
POST /notifications/{id}/mark_read/
POST /notifications/mark_all_read/
GET  /notifications/unread_count/
```

## Reports
```
GET /reports/summary/   — All analytics data for charts
```

---

## Response Format
All list endpoints return:
```json
{
  "count": 42,
  "next": "http://localhost:8000/api/v1/accidents/?page=2",
  "previous": null,
  "results": [...]
}
```

## Error Format
```json
{ "detail": "Error message" }
{ "field_name": ["Validation error message"] }
```

## HTTP Status Codes
| Code | Meaning               |
|------|-----------------------|
| 200  | OK                    |
| 201  | Created               |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 429  | Rate Limited          |
| 500  | Internal Server Error |

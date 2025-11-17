# Frontend Code Structure Reference

## Directory Organization

```
health-connect-app/
├── app/
│   ├── page.tsx                          ← Landing page
│   ├── auth/
│   │   ├── login/page.tsx                ← Login
│   │   └── signup/page.tsx               ← Provider signup
│   ├── chat/page.tsx                     ← Messaging interface
│   ├── dashboard/
│   │   ├── hospital/
│   │   │   ├── page.tsx                  ← Hospital dashboard (charts)
│   │   │   ├── patients/
│   │   │   │   ├── page.tsx              ← Patient list + condition
│   │   │   │   ├── new/page.tsx          ← Add patient form
│   │   │   │   └── [id]/
│   │   │   │       ├── edit/page.tsx     ← Edit patient
│   │   │   │       └── health-tracker/page.tsx
│   │   │   ├── prescriptions/
│   │   │   │   ├── page.tsx
│   │   │   │   └── new/page.tsx
│   │   │   ├── emergency-alerts/page.tsx
│   │   │   └── appointments/page.tsx
│   │   └── patient/
│   │       ├── page.tsx                  ← Patient dashboard (simplified)
│   │       ├── health-tracker/page.tsx
│   │       ├── appointments/page.tsx
│   │       ├── prescriptions/page.tsx
│   │       ├── medication-tracker/page.tsx
│   │       ├── medical-history/page.tsx
│   │       ├── family-access/page.tsx
│   │       ├── emergency-contacts/page.tsx
│   │       └── book-appointment/page.tsx
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts            ← POST: Login
│       │   └── signup/route.ts           ← POST: Signup
│       ├── patients/
│       │   ├── route.ts                  ← POST/GET patients
│       │   └── [id]/route.ts             ← GET/PUT patient
│       ├── health-tracker/route.ts
│       ├── chat/route.ts
│       ├── notifications/send-emergency-alert/route.ts
│       └── (more routes...)
├── components/
│   ├── ui/                               ← shadcn components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── badge.tsx
│   │   └── (more UI components)
│   └── dashboard/
│       ├── hospital-sidebar.tsx
│       ├── patient-sidebar.tsx
│       ├── patient-condition-chart.tsx   ← Pie chart (condition distribution)
│       ├── patient-status-chart.tsx      ← Bar chart (status trends)
│       ├── patient-status-table.tsx      ← Patient list with condition
│       ├── health-records-table.tsx      ← Health metrics table
│       ├── patient-health-tracker-chart.tsx ← Line chart (wellness)
│       ├── appointments-and-reminders.tsx ← Appointments & reminders
│       ├── recent-updates.tsx            ← Recent activity feed
│       ├── stats-overview.tsx            ← Quick stat cards
│       ├── recent-appointments.tsx
│       ├── health-summary.tsx
│       ├── health-tracker-chart.tsx
│       ├── health-tracker-form.tsx
│       ├── prescriptions-list.tsx
│       └── (more components)
├── lib/
│   ├── auth.ts                           ← Auth utilities
│   └── utils.ts                          ← Helper functions
├── prisma/
│   └── schema.prisma                     ← Database schema (to connect)
└── public/                               ← Static assets
```

---

## Pages Ready for Backend Integration

### 1. Hospital Dashboard (`app/dashboard/hospital/page.tsx`)

**Components used:**
- `StatsOverview` - 4 quick metric cards
- `PatientConditionChart` - Pie chart
- `PatientStatusChart` - Bar chart
- Button to add new patient

**Mock data to replace:**
- Patient condition distribution in `patient-condition-chart.tsx` line 11
- Patient status trends in `patient-status-chart.tsx` line 14

**API calls needed:**
```javascript
GET /api/patients/conditions
GET /api/patients/status-history
GET /api/patients  // for overview
```

---

### 2. Patients List (`app/dashboard/hospital/patients/page.tsx`)

**Component:** `PatientStatusTable`
**Mock data:** Lines 12-22 (patient array)
**Columns:** Name, Age, Condition ✅, Status, Last Update, Actions (View Record, Edit)
**API call needed:**
```javascript
GET /api/patients
// Expected response
{
  id, name, age, condition, status, lastUpdate
}
```

---

### 3. Add Patient (`app/dashboard/hospital/patients/new/page.tsx`)

**Form fields:**
- Full Name ✅
- Email ✅
- Phone ✅
- Date of Birth ✅
- Blood Type ✅
- **Primary Condition/Diagnosis** ✅ (NEW - dropdown)
- Known Allergies ✅

**API call:**
```javascript
POST /api/patients
// Payload includes: condition field
```

---

### 4. Edit Patient (`app/dashboard/hospital/patients/[id]/edit/page.tsx`)

**Same fields as Add Patient**
**API calls:**
```javascript
GET /api/patients/[id]  // Load patient data
PUT /api/patients/[id]  // Update patient
```

---

### 5. Patient Health Tracker (`app/dashboard/hospital/patients/[id]/health-tracker/page.tsx`)

**Components:**
- Form to add health reading
- Chart displaying trends
- **NEW:** `HealthRecordsTable` - Health records history table

**Table columns:**
- Date & Time
- Blood Pressure
- Blood Sugar
- Heart Rate
- Weight
- Notes

**API calls:**
```javascript
GET /api/health-tracker?patientId=[id]
POST /api/health-tracker
```

---

### 6. Patient Dashboard (`app/dashboard/patient/page.tsx`)

**Components:**
- Welcome header
- `PatientHealthTrackerChart` - 6-week wellness progress
- `AppointmentsAndReminders` - Upcoming appointments & health reminders

**Mock data to replace:**
- Health tracker data in `patient-health-tracker-chart.tsx` line 12
- Appointments in `appointments-and-reminders.tsx` line 21
- Reminders in `appointments-and-reminders.tsx` line 48

**API calls needed:**
```javascript
GET /api/health-tracker/progress?patientId=[id]
GET /api/appointments?patientId=[id]
GET /api/reminders?patientId=[id]
```

---

### 7. Chat Page (`app/chat/page.tsx`)

**Mock data:** Lines 26-31 (conversations), Lines 38-58 (messages)
**API calls needed:**
```javascript
GET /api/messages/conversations
GET /api/messages/[conversationId]
POST /api/messages/send
```

---

### 8. Authentication (`app/auth/login/page.tsx`, `app/auth/signup/page.tsx`)

**API calls (already integrated but need backend):**
```javascript
POST /api/auth/login
POST /api/auth/signup
```

---

## Component Mock Data Locations

### Charts
| Component | File | Line | Mock Data |
|-----------|------|------|-----------|
| PatientConditionChart | `components/dashboard/patient-condition-chart.tsx` | 11 | Condition distribution array |
| PatientStatusChart | `components/dashboard/patient-status-chart.tsx` | 14 | Weekly status data |
| PatientHealthTrackerChart | `components/dashboard/patient-health-tracker-chart.tsx` | 12 | 6-week progress |
| HealthTrackerChart | `components/dashboard/health-tracker-chart.tsx` | See in component | Dynamic from props |

### Tables & Lists
| Component | File | Line | Mock Data |
|-----------|------|------|-----------|
| PatientStatusTable | `components/dashboard/patient-status-table.tsx` | 6 | Patients array |
| AppointmentsAndReminders | `components/dashboard/appointments-and-reminders.tsx` | 21, 48 | Appointments & reminders |
| HealthRecordsTable | `components/dashboard/health-records-table.tsx` | Props | Dynamic from props |

### Pages
| Page | File | Line | Mock Data |
|------|------|------|-----------|
| Hospital Dashboard | `app/dashboard/hospital/page.tsx` | Components | Uses component data |
| Patients List | `app/dashboard/hospital/patients/page.tsx` | 12 | Patients array |
| Patient Dashboard | `app/dashboard/patient/page.tsx` | Components | Uses component data |
| Chat | `app/chat/page.tsx` | 26, 38 | Conversations & messages |

---

## API Routes Already Created

### Partially Implemented (Need Database)
- `POST /api/auth/login` - Uses mock users
- `POST /api/auth/signup` - Uses mock users
- `POST /api/patients` - In-memory storage
- `GET /api/patients` - In-memory storage
- `GET /api/patients/[id]` - In-memory storage
- `PUT /api/patients/[id]` - In-memory storage
- `POST /api/health-tracker` - In-memory storage
- `GET /api/health-tracker` - In-memory storage

### Files to Update
```
app/api/
├── auth/
│   ├── login/route.ts         ← Replace mock users with DB
│   └── signup/route.ts        ← Replace mock users with DB
├── patients/
│   ├── route.ts               ← Replace array with DB query
│   └── [id]/route.ts          ← Replace array with DB query
├── health-tracker/route.ts    ← Replace array with DB query
└── (other endpoints to create)
```

---

## Data Models for Implementation

All data structures are defined in components. Extract from:

**Patient:**
- `app/dashboard/hospital/patients/new/page.tsx` - Form fields
- `components/dashboard/patient-status-table.tsx` - Display fields

**Health Record:**
- `app/dashboard/hospital/patients/[id]/health-tracker/page.tsx` - Interface definition
- `components/dashboard/health-records-table.tsx` - Display fields

**Appointment:**
- `components/dashboard/appointments-and-reminders.tsx` - Data structure

**Reminder:**
- `components/dashboard/appointments-and-reminders.tsx` - Data structure

---

## Files to Create/Modify for Backend

### New API Routes to Create
```
app/api/
├── patients/
│   ├── route.ts               ← Update to use DB
│   ├── [id]/route.ts          ← Update to use DB
│   ├── conditions/route.ts     ← New: Condition distribution
│   └── status/route.ts        ← New: Status overview
├── health-tracker/
│   ├── route.ts               ← Update to use DB
│   ├── [id]/route.ts          ← Update to use DB
│   └── progress/route.ts      ← New: Progress data
├── appointments/route.ts      ← New
├── reminders/route.ts         ← New
├── prescriptions/route.ts     ← New
├── messages/
│   ├── route.ts               ← New
│   ├── conversations/route.ts ← New
│   └── [conversationId]/route.ts ← New
└── emergency-alerts/route.ts  ← New
```

---

## Status Summary

### ✅ Frontend Ready
- All pages structured
- All components in place
- TypeScript types defined
- Error handling implemented
- Responsive design complete

### 🔄 In Progress
- Database schema needed
- API route implementations

### ⏳ Not Started
- Database migrations
- Real authentication
- Real data persistence

---

## Quick Links to Key Files

**Dashboard Pages:**
- Hospital: `app/dashboard/hospital/page.tsx`
- Patient: `app/dashboard/patient/page.tsx`

**Chart Components:**
- Condition: `components/dashboard/patient-condition-chart.tsx`
- Status: `components/dashboard/patient-status-chart.tsx`
- Health: `components/dashboard/patient-health-tracker-chart.tsx`

**Table Components:**
- Patient Status: `components/dashboard/patient-status-table.tsx`
- Health Records: `components/dashboard/health-records-table.tsx`

**API Routes:**
- Patients: `app/api/patients/route.ts`
- Health Tracker: `app/api/health-tracker/route.ts`

**Utilities:**
- Auth: `lib/auth.ts`
- Utils: `lib/utils.ts`

---

**Your frontend is ready for backend integration!** 🚀

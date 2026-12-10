# MEDORA — Complete React Frontend UI Development

Build a complete, modern healthcare platform named **MEDORA** with the tagline:

"Healthcare, Made More Human."

## 1. PROJECT SCOPE

This project is strictly a FRONTEND-ONLY application.

Technology:
- React.js
- TypeScript
- Vite (if already used in the project)
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Router DOM
- Recharts for charts
- React Hook Form + Zod for frontend form validation

IMPORTANT:
- Do NOT create a backend.
- Do NOT install Laravel, Express, Node API servers, or database systems.
- Do NOT create API endpoints.
- Do NOT connect PostgreSQL, MySQL, Firebase, or external services.
- Do NOT use real authentication.
- Do NOT make HTTP requests to nonexistent APIs.

All content and interactions must use realistic mock data stored locally in the frontend.

Use React state and localStorage where appropriate to simulate data persistence.

## 2. DESIGN DIRECTION

Create a premium, clean, modern healthcare SaaS platform.

Visual references:
- Apple-level visual simplicity.
- Modern healthcare dashboard.
- Professional SaaS interfaces.
- Clean layouts with strong typography.
- Spacious compositions.
- Subtle animations and transitions.

Color palette:
- Primary: #145DA0
- Secondary: #247BA0
- Light Blue: #DCEEFF
- Soft Blue: #EDF5FC
- Background: #F5F9FD
- Surface: #FFFFFF
- Text Primary: #172B4D
- Text Secondary: #6B7C93
- Border: #E5ECF3
- Success: #16A36A
- Warning: #E5A13A
- Error: #DC5555

Typography:
- Inter.
- Clear typographic hierarchy.
- Comfortable readability.
- Consistent font weights.

Design rules:
- Desktop-first responsive design.
- Sidebar width approximately 260px.
- Main content max width approximately 1200px.
- Cards radius 12–16px.
- Inputs and buttons radius 8–12px.
- Subtle borders and shadows.
- Consistent spacing.
- Lucide icons only.
- No emojis as UI icons.
- Avoid excessive gradients.
- Avoid excessive glassmorphism.
- No unnecessary decorative elements.
- Never allow clipped text or overflowing layouts.

## 3. APPLICATION STRUCTURE

Create four separate application areas:

A. Public Website
B. Patient Portal
C. Doctor Workspace
D. Admin Dashboard

Each area must have its own navigation structure and consistent layout.

Use reusable components instead of duplicating the same UI.

## 4. PUBLIC WEBSITE

Create these pages:

1. Home
2. Find a Doctor
3. Doctor Details
4. Services
5. Health Articles
6. Article Details
7. About
8. Contact
9. Login
10. Register

Home:
- Modern navigation bar.
- Hero section with healthcare headline.
- Doctor photography.
- Doctor search component.
- Platform statistics.
- Medical services.
- Featured doctors.
- How MEDORA works.
- Why choose MEDORA.
- Testimonials.
- Health articles.
- CTA section.
- Footer.

Find a Doctor:
- Search doctors.
- Filter by specialty.
- Filter by availability.
- Filter by consultation type.
- Filter by rating.
- Sort results.
- Doctor cards.
- Pagination.

Doctor Details:
- Doctor profile.
- Profile photo.
- Specialty.
- Experience.
- Rating.
- Education.
- Biography.
- Reviews.
- Consultation fee.
- Available appointment dates and times.
- Book Appointment button.

Services:
- Medical specialty categories.
- Service cards.
- Search and category filters.

Health Articles:
- Featured article.
- Article categories.
- Article cards.
- Search and pagination.

Article Details:
- Article content.
- Author.
- Featured image.
- Related articles.

About:
- Mission and vision.
- Platform values.
- Team section.

Contact:
- Contact information.
- Contact form.
- FAQ section.

Login and Register:
- Clean authentication UI.
- Form validation.
- Patient self-registration only; doctor accounts are created by an Admin.
- Keep the demo Admin account available for platform walkthroughs.
- Redirect each signed-in role to its protected dashboard.

## 5. PATIENT PORTAL

Create a consistent patient dashboard layout.

Sidebar:
- Overview
- My Appointments
- Book Appointment
- Medical Records
- Prescriptions
- Notifications
- My Profile
- Log Out

Pages:

01. Overview
- Personalized greeting.
- Upcoming appointment.
- Statistics.
- Quick actions.
- Recent appointments.
- Recent activity.
- Notifications preview.

02. My Appointments
- Upcoming appointments.
- Completed appointments.
- Cancelled appointments.
- Search and filters.
- Appointment details.
- Reschedule interaction.
- Cancel interaction.

03. Book Appointment
Create a functional six-step booking flow:

Step 1: Select specialty.
Step 2: Select doctor.
Step 3: Select date.
Step 4: Select time and consultation type.
Step 5: Review booking information.
Step 6: Booking confirmation.

04. Medical Records
- Medical record list.
- Visit history.
- Doctor information.
- Record details.
- Vital information.
- Download PDF simulation.

05. Prescriptions
- Active prescriptions.
- Previous prescriptions.
- Medication information.
- Dosage and instructions.
- Prescription details.

06. Notifications
- Notification list.
- Categories.
- Read/unread status.
- Mark as read.
- Mark all as read.

07. My Profile
- Personal information.
- Profile photo.
- Contact information.
- Medical information.
- Edit profile.
- Save changes.

## 6. DOCTOR WORKSPACE

Sidebar:
- Overview
- My Schedule
- Appointments
- Patients
- Consultation Notes
- Prescriptions
- Profile
- Log Out

Pages:

01. Overview
- Today's appointments.
- Total patients.
- Upcoming consultations.
- Pending consultation notes.
- Schedule overview.
- Recent activity.

02. My Schedule
- Weekly calendar.
- Daily schedule.
- Available time slots.
- Booked appointments.
- Add availability interaction.

03. Appointments
- Today's appointments.
- Upcoming appointments.
- Completed appointments.
- Cancelled appointments.
- Search and filters.
- Appointment details.

04. Patients
- Patient list.
- Patient details.
- Medical history.
- Appointment history.
- Vital information.

05. Consultation Notes
- Patient information.
- Examination notes.
- Observations.
- Treatment plan.
- Follow-up recommendations.
- Save draft interaction.

06. Prescriptions
- Prescription list.
- Prescription builder.
- Medication rows.
- Dosage.
- Frequency.
- Duration.
- Instructions.
- Preview prescription.

07. Profile
- Personal information.
- Professional information.
- Specialty.
- Education.
- Experience.
- Consultation fee.
- Availability settings.

All clinical actions are demo simulations only, not real medical services.

## 7. ADMIN DASHBOARD

Sidebar:
- Overview
- Doctors
- Patients
- Appointments
- Services
- Articles
- Users
- Settings
- Log Out

Pages:

01. Overview
- Total patients.
- Total doctors.
- Total appointments.
- Revenue statistics using fictional data.
- Appointment trends chart.
- Specialty distribution chart.
- Recent activity.
- Top doctors.

02. Doctors
- Doctor table.
- Search.
- Filters.
- Add doctor.
- Edit doctor.
- Delete confirmation.
- Active/inactive status.

03. Patients
- Patient table.
- Search.
- Filters.
- Patient details.
- Edit and delete simulations.

04. Appointments
- Appointment table.
- Calendar/list view.
- Search.
- Status filters.
- Appointment details.
- Update status.

05. Services
- Service list.
- Add service.
- Edit service.
- Delete service.

06. Articles
- Article management.
- Create article.
- Edit article.
- Publish/unpublish.
- Delete article.

07. Users
- User list.
- View assigned roles; doctor accounts are provisioned from the Admin doctor directory.
- Active/inactive status.

08. Settings
- General settings.
- Platform information.
- Notification preferences.
- Appearance settings.

## 8. PAGE RELATIONSHIPS AND INTERACTIONS

The application must have real frontend navigation and connected interactions.

PUBLIC FLOW:
Home → Find a Doctor → Doctor Details → Book Appointment → Login/Register → Patient Portal.

PATIENT FLOW:
Overview → My Appointments → Appointment Details.

Book Appointment → Select Specialty → Select Doctor → Select Date → Select Time → Review → Confirmation → My Appointments.

My Appointments → Appointment Details → Reschedule or Cancel.

Overview → Medical Records → Record Details.

Overview → Prescriptions → Prescription Details.

Overview → Notifications → Notification Details.

Overview → My Profile → Edit Profile → Save Changes.

DOCTOR FLOW:
Overview → Appointments → Patient Details → Consultation Notes → Save Draft.

Appointments → Patient Details → Medical Records.

Prescriptions → Prescription Builder → Save Prescription.

My Schedule → Add Availability.

ADMIN FLOW:
Overview → Doctors → Add/Edit Doctor.

Overview → Patients → Patient Details.

Overview → Appointments → Appointment Details → Update Status.

Services → Add/Edit Service.

Articles → Create/Edit Article.

Users → Review accounts and roles.

## 9. MOCK DATA RELATIONSHIPS

Create centralized mock data files.

Suggested entities:

- users
- patients
- doctors
- specialties
- appointments
- medicalRecords
- prescriptions
- notifications
- services
- articles

Use stable IDs to connect the data.

Example relationships:

User:
- id
- name
- email
- role

Doctor:
- id
- userId
- specialtyId
- experience
- consultationFee
- rating

Patient:
- id
- userId
- dateOfBirth
- phone

Appointment:
- id
- patientId
- doctorId
- specialtyId
- date
- time
- consultationType
- status

MedicalRecord:
- id
- patientId
- doctorId
- appointmentId
- visitDate

Prescription:
- id
- patientId
- doctorId
- appointmentId
- medications
- status

Notification:
- id
- userId
- title
- description
- isRead

Use fictional demo data consistently across all pages.

When an appointment is booked, add it to the local appointment data.

When a doctor is selected, use that same doctor's information throughout the booking flow and appointment details.

When a prescription is created in the doctor workspace, make it visible in the corresponding patient's prescription page.

When an admin updates doctor or appointment data, reflect that change across relevant frontend pages.

Use localStorage to retain demo changes after refresh where appropriate.

## 10. ROUTING

Use React Router DOM.

Suggested route structure:

Public:
- /
- /doctors
- /doctors/:doctorId
- /services
- /articles
- /articles/:articleId
- /about
- /contact
- /login
- /register

Patient:
- /patient/dashboard
- /patient/appointments
- /patient/book-appointment
- /patient/medical-records
- /patient/prescriptions
- /patient/notifications
- /patient/profile

Doctor:
- /doctor/dashboard
- /doctor/schedule
- /doctor/appointments
- /doctor/patients
- /doctor/consultation-notes
- /doctor/prescriptions
- /doctor/profile

Admin:
- /admin/dashboard
- /admin/doctors
- /admin/patients
- /admin/appointments
- /admin/services
- /admin/articles
- /admin/users
- /admin/settings

Implement:
- Shared layouts.
- Nested routes where appropriate.
- Active sidebar states.
- 404 page.
- Navigation between all pages.
- Demo role switching.

## 11. COMPONENT ARCHITECTURE

Create reusable components:

- PublicNavbar
- PublicFooter
- PatientSidebar
- DoctorSidebar
- AdminSidebar
- DashboardTopbar
- StatCard
- DoctorCard
- AppointmentCard
- StatusBadge
- SearchInput
- FilterDropdown
- DataTable
- EmptyState
- LoadingSkeleton
- ConfirmDialog
- NotificationItem
- PageHeader
- Breadcrumbs

Use shadcn/ui components consistently.

## 12. ANIMATIONS AND UX

Add subtle and professional animations:

- Page transitions.
- Sidebar active transitions.
- Hover effects on cards.
- Button interaction states.
- Dropdown animations.
- Dialog and drawer transitions.
- Skeleton loading states.
- Toast notifications.
- Smooth scrolling.

Avoid excessive animation.

## 13. RESPONSIVE DESIGN

Desktop:
- Full sidebar.
- Spacious dashboard.
- Multi-column layouts.

Tablet:
- Collapsible sidebar.
- Responsive cards and tables.

Mobile:
- Mobile navigation.
- Drawer menu.
- Single-column content.
- Touch-friendly buttons.
- Responsive booking flow.

## 14. FINAL REQUIREMENTS

- Build actual React components and pages.
- Do not create static screenshots or Figma mockups.
- All navigation must work.
- All visible buttons must have meaningful frontend interactions.
- Forms must validate.
- Search and filters must work on mock data.
- Tables and charts must render properly.
- All pages must use consistent design tokens.
- No broken routes.
- No 404 errors for existing menu items.
- No backend or database implementation.

Start by inspecting the existing project structure and dependencies. Then implement the application incrementally without deleting existing working features.

Prioritize a complete and polished Patient Portal first, then Public Website, Doctor Workspace, and Admin Dashboard.

At the end, run the application and verify all routes and interactions.
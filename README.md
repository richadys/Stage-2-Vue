# TicketApp - Vue.js Version

This is the Vue.js implementation of **TicketApp**, a full-featured ticket management web application.  
It includes a landing page with a wavy SVG hero section, authentication (login/signup), a dashboard, and a complete ticket management system with CRUD operations.

---

## Features

### Landing Page
- Eye-catching hero section with wavy SVG background and decorative circles.
- Call-to-Action buttons: **Login** and **Get Started**.
- Fully responsive design.
- Consistent footer on all pages.

### Authentication
- Login and Signup forms with validation.
- Inline error messages for invalid credentials.
- Session management via `localStorage`.
- Redirects authenticated users to the dashboard.

### Dashboard
- Shows ticket statistics: total, open, and resolved tickets.
- Navigation links to the Ticket Management page.
- Logout button clears session and returns to landing page.

### Ticket Management
- Create, Read, Update, Delete tickets.
- Real-time validation:
  - Title and Status are mandatory.
  - Status only accepts `open`, `in_progress`, or `closed`.
- Success/error feedback via alerts (can be enhanced with toasts).
- Tickets displayed in card-style boxes with status color coding.

### Design & Accessibility
- Max-width 1440px, centered layout.
- Hero section includes wave SVG and at least one decorative circle.
- Card-style layout for tickets and stats.
- Semantic HTML, visible focus states, sufficient color contrast.

---

## Project Structure


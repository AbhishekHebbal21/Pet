# 🐾 PetPulse — Modern Petcare Management Platform

[![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.16-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.15.0-black?logo=framer)](https://www.framer.com/motion/)
[![Recharts](https://img.shields.io/badge/Recharts-2.15.0-22c55e)](https://recharts.org/)

**PetPulse** is a human-crafted, responsive, client-side Petcare Management Platform engineered with **React, Vite, Tailwind CSS, Framer Motion, and Recharts**. Designed specifically to move away from generic AI boilerplate aesthetics, it utilizes a warm, tactile editorial visual system inspired by high-end modern animal health services (warm oatmeal paper surfaces, deep British racing / forest green accents, terracotta & honey highlights, and custom micro-surfaces).

All application state is decoupled in `src/data/mockPetData.js` and persists across sessions via **LocalStorage**.

---

## 🌟 Key Modules & Capabilities

### 1. 🧭 Care Dashboard & Companion Management
- **Warm Editorial Header**: Global search bar that triggers a spotlight **Command Palette (⌘K / Ctrl+K)**, real-time companion switcher dropdown (*Max - Golden Retriever*, *Luna - Persian Cat*, *Milo - French Bulldog*, *Kiwi - Sun Conure*), and instant **"+ New Pet"** modal.
- **Companion Hero Card**:
  - Live patient vitals: Age, Current Weight, Body Condition Score (BCS 5/9 Ideal), Microchip ISO barcode preview, Blood Group.
  - Companion temperament tags (*"Gentle & Loving"*, *"Ball Obsessed"*, *"Water Enthusiast"*).
  - Active pet insurance policy chip with 1-click status check.
  - Direct triggers for **"Digital ID Pass"** and **"Edit Pet Profile"**.
- **Quick Stats Evaluation Row**:
  - Immunization tracker with upcoming/overdue status.
  - Next confirmed clinical appointment.
  - Body mass evaluation against breed ideal reference area.
  - Quick link to the Nutrition & Toxicity index.
- **Embedded Daily Care Plan Preview**:
  - Live 0-100% daily wellness completion dial directly on the dashboard.
  - Fast toggles for morning/evening feeding, daily medications, and water bowl refills.

### 2. ⏰ Daily Care & Routine Hub *(New Feature)*
- **Daily Care Completion Ring**: Real-time progress metric tracking completed daily responsibilities.
- **Feeding & Portion Schedule**: Morning & Evening meal logs with portion sizes, food brands, and timestamped "Mark Fed" tracking.
- **Medication & Supplement Adherence Tracker**: Tracks prescribed pills and drops with active day streaks (🔥) and "Mark Taken" toggles.
- **Outdoor Exercise & Potty Log**:
  - Distance, duration, route notes, and bathroom status (*Both Pee & Poop*, *Pee only*, *Poop only*).
  - Built-in **Paw Thermal Safety Warning** alert (7-second asphalt heat test for summer walks).
  - **"+ Log Walk"** interactive modal.
- **Grooming & Preventative Hygiene Schedule**:
  - Tracks recurring intervals for nail trims, ear canal flushes, teeth brushing, de-shedding baths, and flea/tick chews.
  - 1-click "Done Today" action resetting interval dates.
- **Water Bowl Refill Log**: Quick confirmation of daily fresh bowl maintenance.

### 3. 🍎 Nutrition, Calorie & Symptom Triage Hub *(New Feature)*
- **Scientific Caloric Needs Calculator (RER & MER)**:
  - Inputs: current weight, species, life stage (Growth, Adult, Senior), neuter status, activity level, and weight goal (Maintain, Weight Loss, Muscle Gain).
  - Formulas: Resting Energy Requirement ($RER = 70 \times \text{weight}^{0.75}$) and Maintenance Energy Requirement (MER) tailored for canines and felines.
  - Output: Exact Recommended Daily Energy (kcal/day), morning/evening portion breakdown, and equivalent cups of kibble.
  - Interactive Body Condition Score (BCS 1-9) visualization gauge.
- **Searchable Toxic vs Safe Foods Database**:
  - 30+ categorized foods (Deadly Toxic ☠️, High Hazard ⚠️, Caution 🧀, Safe Superfood 🥦).
  - Detailed toxic mechanisms (Theobromine, Xylitol, Persin, Thiosulfates, Tartaric acid), observed symptoms, and urgent veterinary steps.
- **Interactive Veterinary Symptom Checker & Triage Engine**:
  - Covers Digestive, Breathing/Respiratory, Mobility/Limping, and Eyes/Ears symptoms.
  - Evaluates condition into three clear triage tiers:
    - 🔴 **Emergency ER Now** (Life-threatening symptoms, red-flag checklist, 1-tap ER dial).
    - 🟡 **Vet Visit Soon** (Schedule clinic visit within 24-48 hours).
    - 🟢 **Monitor at Home** (Step-by-step home first-aid and hydration steps).

### 4. 🪪 Companion Digital Health ID Pass *(New Feature)*
- Authentic digital wallet card modal designed to international CR80 wallet card specs.
- Displays companion photo, microchip RFID barcode, rabies tag ID, blood group, emergency guardian contacts, and primary insurance details.
- 1-click **"Print / Save PDF"** action formatted for international travel, boarding facilities, or pet sitting handovers.

### 5. ✏️ Companion Profile Editor *(New Feature)*
- Inline editing modal to update companion vitals, birthdate, weight, dietary instructions, known allergies, temperament tags, and insurance policy credentials.

### 6. ⚡ Global Command Palette (⌘K / Ctrl+K) *(New Feature)*
- Spotlight search dialog accessible anywhere in the app with keyboard shortcuts.
- Fast fuzzy navigation across tabs, companion switching, vaccine doses, medical records, toxic foods, and quick actions.

### 7. 🛡️ Digital Pet Passport & Clinical History
- **Vaccination Timeline**: Filterable by *All*, *Completed*, *Due Soon*, and *Overdue* with batch numbers and status toggles.
- **Medical Records Feed**: Filterable by *Vet Visits*, *Prescriptions*, *Lab Results*, and *Surgery*.
- **Printable Medical Handover PDF Modal**: Client-side formatted veterinary summary.

### 8. 📅 Veterinary Appointment Wizard
- 4-step scheduling flow: Select Service -> Select Specialist -> Choose Date & Slot -> Review & Confirm with LocalStorage persistence.
- Upcoming bookings ledger with cancellation support.

### 9. 🏷️ Smart Collar Tag & Lost Pet Rescue Simulator
- Anodized collar tag preview + mobile phone viewport simulating what a Good Samaritan sees when scanning the tag.
- Emergency rescue banner, 1-tap guardian phone dialer, SMS button, and simulated satellite GPS location ping.

### 10. 📈 Health & Expense Analytics
- Interactive weight progression line chart (`recharts`) against breed ideal min/max reference bands.
- Stacked monthly expense breakdown across food, veterinary pharmacy, grooming spa, and gear.

### 11. 🚨 24/7 Verified Emergency SOS Locator
- Distance-calculated verified emergency trauma centers.
- 1-tap hospital dialer, poison control hotline (`(800) 222-1222`), and veterinary first aid guides (Toxic ingestion, CPR resuscitation, heatstroke cooling).

---

## 🛠️ Tech Stack & Architecture

```text
src/
├── main.jsx                           # Application entry point
├── App.jsx                            # Core container & tab router
├── index.css                          # Tailwind base directives & warm custom styling
├── context/
│   └── PetContext.jsx                 # Global state management & LocalStorage persistence
├── data/
│   └── mockPetData.js                 # Complete decoupled dataset (pets, routines, triage, foods)
├── utils/
│   └── formatCurrency.js              # Currency formatter
└── components/
    ├── common/
    │   ├── Badge.jsx                  # Tactile semantic badges
    │   ├── Modal.jsx                  # Framer Motion animated modal dialog
    │   ├── Toast.jsx                  # System feedback toast
    │   └── CommandPaletteModal.jsx    # Spotlight search (⌘K / Ctrl+K)
    ├── layout/
    │   ├── Navbar.jsx                 # Warm header with pet switcher & search
    │   ├── Sidebar.jsx                # Tactile pill navigation tabs
    │   └── Footer.jsx                 # Hotline & platform sitemap
    ├── dashboard/
    │   ├── PetHeroCard.jsx            # Editorial companion vitals & status hero
    │   ├── QuickStatsRow.jsx          # Metric cards with progress indicators
    │   ├── DailyCarePreview.jsx       # Today's daily care checklist widget
    │   ├── UpcomingSummary.jsx        # Next visits widget
    │   ├── RecentHealthFeed.jsx       # Recent medical encounters
    │   ├── EditPetModal.jsx           # Companion profile editor
    │   ├── PetIdCardModal.jsx         # Printable digital wallet pass
    │   └── AddPetModal.jsx            # Companion registration modal
    ├── routine/
    │   └── DailyRoutineTracker.jsx    # Daily feeding, meds, walks & grooming hub
    ├── nutrition/
    │   └── NutritionAndTriage.jsx     # Calorie calculator, toxic food index & symptom triage
    ├── passport/
    │   ├── VaccinationTimeline.jsx    # Immunization ledger
    │   ├── MedicalRecordsLog.jsx      # Clinical records feed
    │   ├── AddVaccineModal.jsx        # Vaccine addition modal
    │   ├── AddRecordModal.jsx         # Medical record modal
    │   └── PrintablePassportModal.jsx # Official printable veterinary summary
    ├── booking/
    │   ├── AppointmentBookingWizard.jsx # Multi-step booking wizard
    │   └── UpcomingBookingsList.jsx   # Bookings ledger
    ├── lostfound/
    │   └── CollarQRSimulator.jsx      # Smart collar tag & mobile rescuer screen
    ├── analytics/
    │   ├── WeightProgressionChart.jsx # Recharts weight progression line chart
    │   ├── ExpenseVisualizer.jsx      # Recharts monthly expense stacked bar chart
    │   ├── AddWeightModal.jsx         # Weight weigh-in modal
    │   └── AddExpenseModal.jsx        # Expense logging modal
    └── sos/
        ├── EmergencySOSLocator.jsx    # Verified 24/7 trauma hospitals
        └── PetFirstAidGuideModal.jsx  # First aid & CPR protocols
```

---

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ (tested on Node 20 & 24)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/petpulse.git
cd petpulse

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

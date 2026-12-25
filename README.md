# ClinicQ

A token queue dashboard for clinics. Reception adds a patient, the patient gets the next serial for that doctor, and the screen shows who is being served now.

## Features

- Doctors with specialty, room and fee
- Automatic serial per doctor per day. A cancelled serial is never given to someone else
- Live queue with now-serving, waiting, serving and done counts, refreshed every 15 seconds
- Visit statuses: waiting, serving, done and cancelled

## Getting started

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/0xzahed/clinicq.git
cd clinicq
npm install
npm run dev
```

Open http://localhost:3000 and use the demo data button to fill the dashboard.

## Configuration

Everything is optional. To change a setting, create a `.env.local` file in the project root:

```bash
MONGODB_URI=mongodb://localhost:27017/clinicq
```

Without `MONGODB_URI` the app saves to a local file in `.data/`, which is git-ignored.

## API

| Route | Methods | Purpose |
|---|---|---|
| `/api/doctors` | GET, POST, DELETE | List, add and remove doctors |
| `/api/visits` | GET, POST, PATCH, DELETE | Manage visits and their status |
| `/api/queue` | GET | Queue for a day, with optional `date` and `doctorId` |
| `/api/seed` | POST | Add demo data |

## Project structure

```text
app/       dashboard page and API routes
lib/       business rules, storage and database connection
models/    Mongoose schemas
```

## Good to know

- There is no login yet. Add authentication before putting real customer data in it or hosting it publicly.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Mongoose.

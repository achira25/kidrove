# kidrove-workshop

Workshop landing page for KidRove's AI & Robotics Summer 2026 program.

## Running it locally

**Backend**
```
cd backend
npm install
cp .env.example .env
npm run dev
```

**Frontend**
```
cd frontend
npm install
cp .env.example .env
npm start
```

## API

`POST /api/enquiry` — body: `{ name, email, phone }`

MongoDB is optional — add `MONGO_URI` to backend `.env` to enable it. Without it, enquiries just log to console.

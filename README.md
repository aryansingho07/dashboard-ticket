# Bus Ticket Commission Dashboard

A simple and elegant Next.js + React + TypeScript dashboard for tracking bus ticket bookings and agent commissions.

## Features

- One-click ticket booking
- Real-time commission tracking
- Booking list with passenger details
- Clean, responsive UI with Tailwind CSS
- Automatic commission calculation (27% default)

## Dashboard Overview

### Key Metrics
- **Total Commission Earned**: Sum of all commissions from bookings
- **Total Bookings**: Count of all tickets booked
- **Book a Ticket Button**: Instantly add new bookings

### Booking List
View all bookings in a table format with:
- Ticket Number
- Passenger Name
- Booking Date
- Ticket Amount
- Commission Earned

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
dashborad/
├── components/
│   └── SearchForm.tsx          # Main dashboard component
├── pages/
│   ├── _app.tsx                # Next.js app wrapper
│   └── index.tsx               # Home page
├── styles/
│   └── globals.css             # Global styles with Tailwind
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Color Scheme

- **Background**: White (#FFFFFF)
- **Text**: Black (#000000)
- **Buttons & Accents**: Blue (#004AAD)
- **Button Text**: White

## How It Works

1. **Initial State**: Dashboard loads with 3 sample bookings
2. **Book a Ticket**: Click the blue button to add a new booking
3. **Auto-Generated Data**:
   - Random passenger name
   - Random ticket amount (₹1000-₹3000)
   - Auto-calculated 27% commission
   - Current date
   - Sequential ticket number
4. **Real-time Updates**: Commission total and booking count update instantly

## Customization

### Change Commission Percentage

Edit [components/SearchForm.tsx](components/SearchForm.tsx):

```typescript
const randomCommission = Math.round(randomAmount * 0.27);
```

Change `0.27` to your desired commission rate (e.g., `0.30` for 30%)

### Modify Passenger Names

Edit the names array in [components/SearchForm.tsx](components/SearchForm.tsx):

```typescript
const names = ["Suresh Verma", "Anita Desai", "Vikram Singh", "Meera Reddy", "Karan Mehta"];
```

### Adjust Ticket Amount Range

Edit the random amount calculation:

```typescript
const randomAmount = Math.floor(Math.random() * 2000) + 1000;
```

This generates amounts between ₹1000-₹3000. Adjust values as needed.

## Technologies Used

- **Next.js 14** - React framework with Pages Router
- **React 18** - UI library with hooks
- **TypeScript 5** - Type safety
- **Tailwind CSS 3** - Utility-first styling

## Future Enhancements

- Add booking form with custom passenger details
- Export bookings to CSV/PDF
- Date range filtering
- Commission percentage customization per booking
- Backend integration with database
- User authentication

## License

MIT

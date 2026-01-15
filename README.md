# FIFA World Cup 2026 - Ticket Sales Website

A professional, feature-rich website for selling FIFA World Cup 2026 tickets and travel packages.

## Features

- **Match Schedule**: Complete schedule with real dates, venues, and participating countries
- **Travel Packages**: Comprehensive packages including match tickets, hotel accommodations, and flights
- **Country Flags**: Display of all participating countries with flag images
- **Multiple Payment Methods**: 
  - Credit Card
  - Cryptocurrency
  - Apple Pay
  - SEPA Transfer
  - PayPal
- **Payment Simulation**: Complete payment flow with form validation
- **Professional Design**: Modern, animated UI with beautiful visuals
- **Real Pricing**: Ticket prices based on real FIFA World Cup 2026 pricing structure

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Country Flags Setup**
   The country flags should be accessible from the public directory. If your `country` folder is at the root:
   - Create a `public` directory if it doesn't exist
   - Copy or symlink the `country` folder to `public/country`
   - Alternatively, the flags can be accessed from the root `country` folder (configured in the app)

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── Hero.tsx        # Hero section
│   ├── Navigation.tsx  # Navigation bar
│   ├── MatchSchedule.tsx # Match listings
│   ├── MatchModal.tsx  # Match details modal
│   ├── Packages.tsx    # Travel packages
│   ├── Countries.tsx   # Participating countries
│   ├── PaymentForm.tsx # Payment form
│   └── Footer.tsx      # Footer
├── data/               # Data files
│   ├── matches.ts      # Match schedule data
│   ├── countries.ts    # Countries data
│   ├── packages.ts     # Travel packages data
│   └── venues.ts       # Venues data
└── country/            # Country flag images (should be in public/country for Next.js)
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Payment Methods

The website supports multiple payment methods:
- Credit Card (Visa, MasterCard, American Express)
- Cryptocurrency (Bitcoin, Ethereum, etc.)
- Apple Pay
- SEPA Transfer (European bank transfers)
- PayPal

## Ticket Pricing

Prices are based on real FIFA World Cup 2026 pricing:
- Group Stage: $60 - $620 (non-host) / $75 - $2,735 (host nations)
- Round of 32: $105 - $750
- Round of 16: $170 - $980
- Quarter-finals: $275 - $1,775
- Semi-finals: $420 - $3,295
- Final: $2,030 - $7,875

## License

This is a demonstration project for FIFA World Cup 2026 ticket sales.
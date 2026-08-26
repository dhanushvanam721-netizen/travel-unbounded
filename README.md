# Travel Unbounded — Full Stack Web Application

A full-stack travel company web application built for Travel Unbounded to present destination packages, convey company branding, and persist custom booking enquiries to a database.

## Live Demo
- **URL**: [https://travel-unbounded.vercel.app](https://travel-unbounded.vercel.app)

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: MongoDB Atlas (via Mongoose)
- **Form Validation**: React Hook Form + Zod (Client & Server side)
- **Icons**: Lucide React
- **Deployment**: Vercel

## Key Features
1. **Interactive Home Page**: Dynamic card views for both Indian and International destinations, linking directly to personalized enquiry forms.
2. **Company Story**: Contextual About page featuring company mission, core offerings, and physical office addresses across Bangalore, Kerala, and Nairobi.
3. **End-to-End Form Processing**: 
   - Full client-side & server-side validation.
   - Restricts travel date selection to future dates.
   - Includes custom country code selector.
   - Non-blocking custom modal feedback on completion.
4. **Database Integration**: Server API route (`/api/enquiry`) validates and stores submissions in MongoDB with timestamp logging.

## Local Setup Instructions

### 1. Clone & Install
```bash
git clone [https://github.com/your-username/travel-unbounded.git](https://github.com/your-username/travel-unbounded.git)
cd travel-unbounded
npm install
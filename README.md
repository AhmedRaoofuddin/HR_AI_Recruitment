# HR AI Recruitment - AI-Powered Interview Platform

A modern, AI-powered recruitment platform that automates the interview process using OpenAI. Built with Next.js, featuring AI-driven question generation, candidate assessment, and comprehensive interview management.

## 🚀 Features

### For Recruiters
- **AI-Powered Interview Creation**: Generate personalized interview questions using OpenAI GPT-4
- **Voice-Based Interviews**: Conduct automated interviews (VAPI integration ready)
- **Real-time Feedback**: Get instant AI-generated feedback and scoring for candidates
- **Credit System**: Pay-per-interview model with flexible credit packages
- **Dashboard Analytics**: Track interview performance and candidate metrics
- **User Management**: Manage candidates, view results, and export data
- **Phone Screening**: AI-powered phone screening calls

### For Candidates
- **Seamless Interview Experience**: Join interviews via unique links
- **Voice Interaction**: Natural conversation with AI interviewer
- **Instant Feedback**: Receive detailed feedback and scoring immediately
- **Profile Management**: Upload CV, manage personal information
- **Interview History**: View past interviews and results

### For Administrators
- **User Management**: Ban/unban users, manage accounts
- **System Monitoring**: View all interviews and system statistics
- **Data Export**: Export user and interview data
- **Platform Control**: Full administrative control

## 🛠 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animations
- **Radix UI** - Accessible components
- **Lucide React** - Icons

### Backend & Database
- **Supabase** - Backend-as-a-Service (Demo mode available)
  - PostgreSQL database
  - Authentication (Google OAuth, email/password)
  - Real-time subscriptions
  - File storage

### AI & Voice
- **OpenAI GPT-4** - AI question generation and feedback
- **VAPI AI** - Voice agent platform (optional)
- **Deepgram** - Speech-to-text
- **PlayHT** - Text-to-speech

## 📸 Screenshots

### Dashboard
![Recruiter Dashboard](public/ai2.png)

### Candidate Dashboard
![Candidate Dashboard](public/ai3.png)

### Homepage
![Homepage](public/ai1.png)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI API key (required)
- Supabase account (optional - demo mode available)
- VAPI AI account (optional - for voice interviews)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/AhmedRaoofuddin/HR_AI_Recruitment.git
cd HR_AI_Recruitment
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Variables**
Create a `.env.local` file in the root directory:
```env
# OpenAI API Key (Required)
OPENAI_API_KEY=your_openai_api_key

# Supabase Configuration (Optional - for production)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# VAPI AI Configuration (Optional - for voice interviews)
NEXT_PUBLIC_VAPI_API_KEY=your_vapi_api_key

# Optional
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎮 Demo Mode

The application includes a **Demo Mode** that works without Supabase:

### Demo Login Credentials

**Recruiter Account:**
- Email: `recruiter@demo.com`
- Password: `demo123`
- Credits: 10

**Candidate Account:**
- Email: `candidate@demo.com`
- Password: `demo123`
- Credits: 3

In demo mode, all features work except persistent storage (data resets on server restart).

## 🎯 Key Features Explained

### AI-Powered Interview Generation
- Uses OpenAI GPT-4 to generate contextual interview questions
- Questions are tailored to job position, description, and duration
- Supports multiple interview types (Technical, Behavioral, Experience, Problem Solving, Leadership)

### Smart Feedback System
- AI analyzes interview conversations
- Provides detailed scoring across multiple dimensions:
  - Technical Skills
  - Communication
  - Problem Solving
  - Experience
  - Behavioral
  - Analysis
- Generates hiring recommendations

### Credit System
- Pay-per-interview model
- Flexible credit packages
- Automatic credit deduction
- Billing integration

## 🔐 Authentication

The app supports multiple authentication methods:
- **Email/Password**: Traditional registration and login
- **Google OAuth**: One-click Google sign-in
- **Role-based Access**: Separate dashboards for recruiters, candidates, and admins
- **Demo Mode**: Auto-login for testing without database

## 📊 Analytics & Reporting

- **Interview Analytics**: Track performance metrics
- **Candidate Scoring**: Detailed evaluation reports
- **Export Functionality**: CSV export for data analysis
- **Real-time Updates**: Live dashboard updates

## 🔧 Configuration

### Supabase Setup (Optional)
1. Create a new Supabase project
2. Enable authentication with Google OAuth
3. Set up the database tables (see SQL schema in docs)
4. Configure RLS policies

### OpenAI Setup (Required)
1. Get API key from [OpenAI](https://platform.openai.com/)
2. Add to `.env.local` as `OPENAI_API_KEY`
3. The app uses GPT-4o-mini by default

### VAPI AI Setup (Optional)
1. Create a VAPI account
2. Configure voice agents
3. Set up webhooks for conversation handling

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## 📁 Project Structure

```
HR_AI_Recruitment/
├── app/                          # Next.js App Router
│   ├── (main)/                   # Main application routes
│   │   ├── recruiter/           # Recruiter dashboard
│   │   │   ├── dashboard/       # Main dashboard
│   │   │   ├── create-interview/ # Interview creation
│   │   │   ├── all-interview/   # Interview management
│   │   │   ├── billing/         # Credit management
│   │   │   └── profile/         # User profile
│   │   └── candidate/           # Candidate dashboard
│   │       ├── dashboard/       # Candidate dashboard
│   │       ├── interviews/      # Interview history
│   │       └── profile/         # Profile management
│   ├── interview/               # Interview flow
│   ├── admin/                   # Admin panel
│   ├── api/                     # API routes
│   │   ├── ai-model/           # AI question generation
│   │   ├── ai-feedback/        # AI feedback generation
│   │   └── admin/              # Admin APIs
│   └── auth/                   # Authentication
├── components/                  # Reusable components
├── context/                    # React contexts
├── lib/                        # Utility libraries
├── services/                   # External services
└── public/                     # Static assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend-as-a-Service
- [OpenAI](https://openai.com/) - AI models
- [VAPI AI](https://vapi.ai/) - Voice agent platform
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Radix UI](https://www.radix-ui.com/) - UI components

## 📧 Support

For support, email support@hr-ai-recruitment.com or open an issue on GitHub.

---

**Built with ❤️ using AI and modern web technologies**

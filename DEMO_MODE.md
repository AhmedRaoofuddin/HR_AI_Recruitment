# 🎮 DEMO MODE - No Database Required!

Your AI Recruitment Agent is now running in **DEMO MODE** without requiring Supabase!

## 🔐 Demo Login Credentials

### Recruiter Account
- **Email**: `recruiter@demo.com`
- **Password**: `demo123`
- Access to: Create interviews, view candidates, manage billing

### Candidate Account
- **Email**: `candidate@demo.com`
- **Password**: `demo123`
- Access to: View interviews, take assessments, see feedback

## ✨ What Works in Demo Mode

### ✅ Fully Functional Features:
1. **Authentication**
   - Login/Logout
   - Sign up (creates mock users)
   - Role-based access (Recruiter/Candidate)

2. **Recruiter Dashboard**
   - Create new interviews
   - Generate AI questions using OpenAI
   - View interview list
   - Manage credits
   - View candidate responses

3. **Candidate Dashboard**
   - View available interviews
   - Join interviews
   - See interview history
   - View feedback and scores

4. **AI Features** (Powered by your OpenAI key)
   - Generate interview questions based on job description
   - AI-powered feedback and scoring
   - Personalized recommendations

### ⚠️ Limited Features (Requires VAPI setup):
- Voice-based interviews (requires VAPI API key)
- Real-time voice interaction

## 📝 How to Use

1. **Start the Application**
   ```bash
   npm run dev
   ```
   Visit: http://localhost:3000

2. **Try as Recruiter**
   - Login with `recruiter@demo.com` / `demo123`
   - Go to Dashboard → Create Interview
   - Fill in job details and let AI generate questions
   - View your created interviews

3. **Try as Candidate**
   - Login with `candidate@demo.com` / `demo123`
   - View available interviews
   - Take an interview
   - Get AI feedback on your responses

4. **Create New Accounts**
   - Sign up with any email
   - Choose role (Recruiter/Candidate)
   - Data persists in memory during the session

## 🔄 Switching to Real Database

When you're ready to use a real database:

1. **Create Supabase Account**
   - Go to https://supabase.com
   - Create a new project

2. **Update .env.local**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_actual_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_supabase_key
   ```

3. **Run Database Migration**
   - Use the SQL schema in README.md
   - Create tables: users, interviews, interview_results

4. **Restart the Server**
   ```bash
   npm run dev
   ```

## 💡 Tips

- Demo data resets when you restart the server
- All features work except persistent storage
- OpenAI integration is fully functional
- Perfect for testing and demonstrations
- No data leaves your machine (except OpenAI API calls)

## 🆘 Common Issues

**Q: I forgot the password**
A: Use `demo123` for all demo accounts

**Q: Can I create new users?**
A: Yes! Sign up creates real mock accounts during your session

**Q: Will my data be saved?**
A: Data persists in memory only - resets on server restart

**Q: Do I need Supabase now?**
A: No! Everything works without it. Connect later when ready.

---

**Enjoy exploring your AI Recruitment Agent! 🚀**


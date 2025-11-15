# 📚 SnapTutor

> **Your AI tutor that teaches, not solves**

SnapTutor is an AI-powered homework assistant that helps students learn through guided tutoring using the Socratic method. Instead of giving direct answers, it asks thoughtful questions that lead students to discover solutions on their own.

Built for [Student HackPad 2025](https://student-hackpad-2025.devpost.com/) 🎓

## ✨ What Makes SnapTutor Different

**Most AI homework helpers just give you the answer.** SnapTutor teaches you how to think.

- 📸 **Snap a photo** of any homework problem
- 🤖 **AI analyzes** using Google's Gemini Vision
- 💬 **Socratic tutoring** guides you to the solution
- 🧠 **Learn by discovering** instead of copying
- 📱 **Mobile-first** design for learning anywhere

## 🎯 The Problem We're Solving

Students often:
- Get stuck on homework with no one to help
- Use AI to cheat rather than learn
- Can't afford expensive tutoring ($50-100/hour)
- Give up when they don't understand concepts

**SnapTutor makes personalized tutoring accessible to everyone, for free.**

## 🚀 Features

### Core Functionality
- **Vision-Powered Analysis**: Upload photos of math, physics, chemistry, and more
- **Interactive Tutoring**: Real-time conversation with an AI tutor
- **Socratic Method**: Asks guiding questions instead of giving answers
- **Subject Detection**: Automatically identifies what you're working on
- **Mobile-Friendly**: Works seamlessly on phones and tablets

### Technical Highlights
- **Gemini 2.0 Flash**: Lightning-fast multimodal AI
- **React + Vite**: Modern, performant frontend
- **Tailwind CSS**: Beautiful, responsive design
- **Real-time Chat**: Smooth conversational experience

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **AI**: Google Gemini 2.0 Flash (Vision + Text)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A free [Gemini API key](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Techy2419/HackPad.git
   cd HackPad
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**

   Create a `.env` file in the project root:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

   Get your free API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**

   Navigate to `http://localhost:5173`

## 🎓 How to Use

1. **Upload a Problem**: Take a photo or upload an image of your homework
2. **AI Analyzes**: SnapTutor identifies the subject and starts tutoring
3. **Engage with Questions**: Answer the AI's guiding questions
4. **Discover the Solution**: Work through the problem step-by-step
5. **Learn the Concept**: Understand the "why" behind the answer

### Example Interaction

```
Student: [Uploads photo of calculus derivative problem]

SnapTutor: I see you're working on derivatives using the chain rule.
Before I help, what do you think the outer function is in this problem?

Student: Is it x²?

SnapTutor: You're on the right track! The outer function is indeed a
power function. Now, what's inside that power - the inner function?

[Conversation continues until student solves it themselves]
```

## 🎨 Design Philosophy

**Teach, Don't Tell**
- Never give direct answers
- Ask guiding questions
- Break down complex concepts
- Celebrate student progress

**Mobile-First**
- Students do homework on their phones
- Clean, intuitive interface
- Fast loading times
- Touch-friendly interactions

**Ethical AI Use**
- Promotes learning over cheating
- Transparent about AI usage
- Privacy-focused (no data storage)
- Free and accessible to all

## 🌟 Impact

### Who Benefits
- **Students** (ages 13-18) struggling with homework
- **Self-learners** who need guidance but can't afford tutors
- **Parents** who want to help but don't remember the material
- **Teachers** who can recommend ethical AI assistance

### Measured Outcomes
- ✅ Makes $100/hour tutoring accessible for free
- ✅ Teaches problem-solving skills, not just answers
- ✅ Reduces homework stress and frustration
- ✅ Works across multiple subjects (STEM focus)

## 🏗️ Project Structure

```
snaptutor/
├── src/
│   ├── components/         # React components
│   ├── services/
│   │   └── gemini.js      # AI integration
│   ├── App.jsx            # Main application
│   └── index.css          # Global styles
├── public/                # Static assets
├── .env.example           # Environment template
└── README.md             # You are here!
```

## 🤖 AI Integration

SnapTutor uses **Google Gemini 2.0 Flash** for:

- **Vision Analysis**: Reading handwritten problems, diagrams, equations
- **Conversational Tutoring**: Multi-turn dialogue with context retention
- **Subject Detection**: Identifying math, physics, chemistry, etc.

### Why Gemini?
- ✅ Multimodal (vision + text) in one API
- ✅ Fast response times for real-time tutoring
- ✅ Free tier with generous limits
- ✅ Designed for educational use cases

## 🎯 Student HackPad 2025

This project was built for the Student HackPad 2025 hackathon.

**Theme**: Tools that make student life easier

**Judging Criteria**:
- ✅ **Impact**: Free tutoring for students worldwide
- ✅ **Creativity**: Socratic method over simple Q&A
- ✅ **UI/UX**: Mobile-first, clean, intuitive design

## 🚧 Future Enhancements

- [ ] Practice problem generation
- [ ] Progress tracking dashboard
- [ ] Subject-specific tutoring modes
- [ ] Study session history
- [ ] Multi-language support
- [ ] Voice input for accessibility

## 📄 License

MIT License - feel free to use this for learning!

## 🙏 Acknowledgments

- **Student HackPad 2025** for the opportunity
- **Google Gemini** for the amazing AI API
- **React + Vite** for the development experience
- **Students everywhere** who inspired this project

## 📧 Contact

Built with ❤️ for students by students.

**Developer**: Techy2419
**Hackathon**: Student HackPad 2025
**Repository**: [github.com/Techy2419/HackPad](https://github.com/Techy2419/HackPad)

---

**Remember**: SnapTutor teaches you to fish, it doesn't just give you a fish 🎣

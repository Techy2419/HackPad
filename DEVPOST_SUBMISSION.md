# SnapTutor - Devpost Submission

## Project Name
SnapTutor

## Tagline
Your AI tutor that teaches, not solves

## Inspiration

Most students face a common struggle: they get stuck on homework with no one to help. The options are limited:
- Wait until tomorrow to ask a teacher
- Pay $50-100/hour for a tutor (if they can afford it)
- Use AI to just get the answer (which means they don't learn)
- Give up entirely

We wanted to change this. **SnapTutor makes personalized, ethical tutoring accessible to every student, completely free.**

## What it does

SnapTutor is an AI-powered homework assistant that helps students learn through the Socratic method:

1. **Snap a photo** of any homework problem (math, physics, chemistry, etc.)
2. **AI analyzes** using Google's Gemini Vision to understand the problem
3. **Interactive tutoring** begins - but instead of giving answers, SnapTutor asks guiding questions
4. **Students discover** the solution themselves through conversation
5. **Real learning** happens - they understand the "why," not just the "what"

### Key Features
- 📸 Vision-powered analysis of handwritten problems, diagrams, and equations
- 💬 Real-time conversational tutoring using Socratic method
- 🎯 Automatic subject detection (Calculus, Physics, Algebra, etc.)
- 📱 Mobile-first design - do homework anywhere
- 🚀 Lightning-fast responses with Gemini 2.0 Flash

## How we built it

**Tech Stack:**
- **Frontend**: React 18 + Vite for fast development
- **AI**: Google Gemini 2.0 Flash (multimodal - vision + text)
- **Styling**: Tailwind CSS for responsive, mobile-first design
- **Icons**: Lucide React for clean UI elements

**Why These Choices:**
- **Gemini Vision**: Most students don't know vision AI exists for homework help - this shows technical sophistication
- **Socratic Method**: We carefully engineered prompts to guide, not solve - addressing the "AI cheating" concern
- **Mobile-First**: Students do homework on phones, not desktops
- **Speed**: Gemini 2.0 Flash provides near-instant responses critical for conversational tutoring

**Development Process:**
1. Built image upload interface (camera + file picker)
2. Integrated Gemini Vision API
3. Designed tutoring prompts using pedagogical principles
4. Created interactive chat interface
5. Polished UI for mobile experience
6. Tested with real homework problems

## Challenges we ran into

1. **Prompt Engineering**: Getting AI to *teach* instead of *solve* required careful prompt design. We iterated multiple times to perfect the Socratic questioning approach.

2. **Mobile UX**: Making the chat interface feel natural on small screens while showing the homework image required thoughtful layout decisions.

3. **API Response Time**: Initially, we tested slower models. Switching to Gemini 2.0 Flash solved this - speed is critical for conversational tutoring.

4. **Error Handling**: Making sure students get helpful feedback when images are unclear or API calls fail.

## Accomplishments that we're proud of

✅ **Ethical AI Use**: Built a tool that helps students *learn*, not cheat
✅ **Technical Innovation**: Showcased Gemini's vision capabilities most students don't know exist
✅ **Mobile-First**: Designed for how students actually do homework
✅ **Accessibility**: Free tutoring that would normally cost $100/hour
✅ **Clean Execution**: Professional UI that looks production-ready
✅ **Real Impact**: Addresses a genuine pain point for millions of students

## What we learned

**Technical Skills:**
- Multimodal AI integration (vision + text in one conversation)
- Prompt engineering for educational applications
- Mobile-first responsive design
- Real-time chat UI/UX patterns

**Product Insights:**
- Students need *guidance*, not *answers*
- Speed matters for conversational AI
- Clear onboarding (API key setup) is critical
- Visual feedback (subject detection) builds trust

**Design Philosophy:**
- Simplicity wins - one core feature done perfectly beats three half-baked features
- Mobile experience can't be an afterthought
- Ethical considerations should guide technical choices

## What's next for SnapTutor

**Short-term (next 2 weeks):**
- [ ] Add practice problem generation ("try a similar problem")
- [ ] Implement progress tracking dashboard
- [ ] Create example problems library for instant demos

**Medium-term (next 2 months):**
- [ ] Subject-specific tutoring modes (adjust tone for different topics)
- [ ] Study session history
- [ ] "I'm still confused" button for alternative explanations

**Long-term vision:**
- [ ] Multi-language support for global accessibility
- [ ] Voice input for accessibility
- [ ] Integration with popular learning platforms (Canvas, Google Classroom)
- [ ] Teacher dashboard to recommend to students
- [ ] Offline mode with cached tutoring strategies

**Impact Goals:**
- Help 10,000 students in first 6 months
- Partner with schools in underserved communities
- Measure learning outcomes (comprehension, not just completion)

## Built With
- React
- Vite
- Tailwind CSS
- Google Gemini AI
- JavaScript
- Lucide React

## Try it out
- [GitHub Repository](https://github.com/Techy2419/HackPad)
- [Live Demo](https://snaptutor.vercel.app) *(coming soon)*

---

## Team
Built by **Techy2419** for Student HackPad 2025

## AI Tools Used
- **Google Gemini 2.0 Flash**: For vision analysis and conversational tutoring
- **Claude Code**: For development assistance and code review

## License
MIT License - free for educational use

---

**Remember: SnapTutor teaches you to fish, it doesn't just give you a fish** 🎣

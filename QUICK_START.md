# 🚀 Quick Start Guide

## Get the App Running in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: `http://localhost:5173`

---

## 🎮 How to Use

### Navigation
- **Next/Previous buttons** - Move between slides
- **Home button** - Return to slide 0 (title)
- **Presentation Mode button** - Enter fullscreen mode optimized for projection
- **Lesson tabs** - Switch between lessons (currently only Lesson 05 is complete)

### Lesson 05 Flow
1. **Title Slide** - Click "Initialize Briefing"
2. **Do Now Quiz** - Answer 5 questions about Hebb's theory (Lesson 04)
3. **Brain Structure** - Explore the four lobes and cerebellum
4. **Localization** - Learn about functional areas (motor, sensory, visual, auditory, language)
5. **Understanding Check** - Test your knowledge with 5 randomized questions ⭐
6. **Brain Mapping** - Interactive simulation matching scenarios to brain areas
7. **Application Analysis** - Reflection questions
8. **Evidence Grid** - Review research studies (Phineas Gage, Broca, Wernicke, Peterson)
9. **Critique Grid** - Evaluate strengths, limitations, and alternatives
10. **Essay Plan** - 8-mark essay structure with AO1/AO3 breakdown

### Features to Try
- ✅ **Refresh the page during Understanding Check** - See answer randomization in action
- ✅ **Toggle Presentation Mode** - Optimizes for classroom projection
- ✅ **Click different brain structures** - Interactive exploration
- ✅ **Complete the Brain Mapping game** - See your score
- ✅ **Expand essay plan sections** - Click to reveal detailed guidance

---

## 📁 Project Structure

```
Biopsychology-GCSE/
├── src/
│   ├── App.jsx                          # Main application
│   ├── main.jsx                         # React entry point
│   ├── index.css                        # Global styles
│   └── components/
│       ├── Lesson05DoNowQuiz.jsx        # Slide 1
│       ├── Lesson05BrainStructure.jsx   # Slide 2
│       ├── Lesson05Localization.jsx     # Slide 3
│       ├── Lesson05UnderstandingCheck.jsx # Slide 4 ⭐
│       ├── Lesson05BrainMapping.jsx     # Slides 5-6
│       ├── Lesson05EvidenceGrid.jsx     # Slide 7
│       ├── Lesson05CritiqueGrid.jsx     # Slide 8
│       └── Lesson05EssayPlan.jsx        # Slide 9
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🎯 Key Validation Points

✅ **Understanding Check (Slide 4)**
- Answers randomize on every page load
- Uses `useMemo` hook for efficiency
- 3 scenario + 2 matching questions
- Tests ONLY slides 2-3 content

✅ **Do Now Quiz (Slide 1)**  
- Tests ONLY Lesson 04 content (Hebb's theory)
- NO Lesson 05 content
- 5 questions for spaced retrieval

✅ **Color Theme**
- Lesson 05: Yellow (`text-yellow-400`, `bg-yellow-900/20`, `border-yellow-800`)
- App overall: Indigo/Blue

---

## 🛠️ Troubleshooting

### Port Already in Use?
```bash
# Kill existing process on port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

### Build Errors?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CSS Not Loading?
- Check that Tailwind directives are in `src/index.css`
- Ensure `postcss.config.js` and `tailwind.config.js` exist

---

## 📚 Learning Outcomes

After completing Lesson 05, students will be able to:

1. **Describe** the four lobes of the brain and the cerebellum
2. **Explain** the principle of localization of function
3. **Identify** specific brain areas and their functions
4. **Distinguish** between Broca's and Wernicke's areas
5. **Evaluate** research evidence supporting localization theory
6. **Analyze** strengths and limitations of the localization approach
7. **Apply** knowledge to practical scenarios
8. **Structure** an 8-mark exam essay on localization

---

## 🎨 Customization

### Change Lesson Color
Edit the color classes in each component:
- `text-yellow-400` → `text-[color]-400`
- `bg-yellow-900/20` → `bg-[color]-900/20`
- `border-yellow-800` → `border-[color]-800`

### Add More Questions
Edit the `questions` array in `Lesson05UnderstandingCheck.jsx`:
```javascript
const baseQuestions = [
  { id: 1, type: 'scenario', question: '...', options: [...], feedback: '...' },
  // Add more here
]
```

### Modify Timings
Update the `time` prop in `PhaseHeader` components in `App.jsx`

---

## 📝 Notes

- Only Lesson 05 is fully implemented
- Lessons 1-4 and 6-10 are placeholders
- The app uses React 18, Vite 4, and Tailwind CSS 3
- Optimized for desktop/tablet, mobile is responsive but not primary target
- Presentation mode hides navigation chrome for cleaner projection

---

## ✅ Success Checklist

Before classroom use:
- [ ] Run `npm run dev` successfully
- [ ] Navigate through all 10 slides
- [ ] Test Understanding Check randomization (refresh page multiple times)
- [ ] Try presentation mode
- [ ] Complete Brain Mapping simulation
- [ ] Review essay plan sections

---

**Ready to teach! 🎓**

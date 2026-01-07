# Biopsychology GCSE - Interactive Learning Platform

A comprehensive, interactive learning platform for GCSE Biopsychology built with React, Vite, and Tailwind CSS.

## 🧠 Features

- **10 Structured Lessons** - Complete curriculum coverage with placeholder lessons 1-4, 6-10
- **Lesson 05: Brain Structure & Localization** - Fully implemented with:
  - Interactive brain structure explorer
  - Localization of function concepts
  - Brain mapping simulation game
  - Research evidence from historical case studies
  - Critical evaluation and essay planning
  
- **Evidence-Based Learning Design**
  - Spaced retrieval practice (Do Now quizzes)
  - Randomized assessment questions
  - Immediate feedback
  - Progressive difficulty
  - Exam preparation materials

- **Presentation Mode** - Full-screen mode optimized for classroom projection
- **Responsive Design** - Works on desktop and tablets

## 🎯 Lesson 05 Structure (45-50 minutes)

1. **Slide 0**: Title Slide
2. **Slide 1**: Do Now Quiz (5 mins) - Reviews Hebb's Theory from Lesson 04
3. **Slide 2**: Brain Structure (10 mins) - Lobes and cerebellum
4. **Slide 3**: Localization of Function (10 mins) - Functional areas and language centers
5. **Slide 4**: Understanding Check (10 mins) - 5 randomized questions (3 scenario + 2 matching)
6. **Slide 5**: Brain Mapping Simulation (12 mins) - Interactive matching game
7. **Slide 6**: Application Analysis (5 mins) - Reflection questions
8. **Slide 7**: Evidence Grid (8 mins) - Phineas Gage, Broca, Wernicke, Peterson et al.
9. **Slide 8**: Critique Grid (8 mins) - Strengths, limitations, alternatives
10. **Slide 9**: Essay Plan (5 mins) - 8-mark essay structure (AO1: 4 marks, AO3: 4 marks)

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Color Scheme

- **Overall App**: Indigo/Blue theme
- **Lesson 05**: Yellow theme (text-yellow-400, bg-yellow-900/20, border-yellow-800)

Each lesson has its own dedicated color:
- Lesson 1: Cyan
- Lesson 2: Amber  
- Lesson 3: Orange
- Lesson 4: Red
- Lesson 5: Yellow
- Lesson 6: Teal
- Lesson 7: Purple
- Lesson 8: Slate

## 📚 Content Coverage

### Brain Structure
- Four lobes: Frontal, Parietal, Temporal, Occipital
- Cerebellum function
- Hemispheric organization

### Localization of Function
- Motor area (frontal lobe)
- Somatosensory area (parietal lobe)
- Visual area (occipital lobe)
- Auditory area (temporal lobe)
- Broca's area (speech production)
- Wernicke's area (language comprehension)

### Research Evidence
- Phineas Gage (1848) - frontal lobe damage
- Paul Broca's patients (1861) - speech production
- Wernicke's patients (1874) - language comprehension
- Peterson et al. (1988) - PET scan evidence

### Critical Evaluation
- Strengths: Research support, practical applications, predictive value
- Limitations: Oversimplification, individual differences, brain plasticity
- Alternatives: Holistic theory, neural network theory

## 🔧 Technical Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

## 📖 Components

### Lesson 05 Components
- `Lesson05DoNowQuiz.jsx` - Retrieval practice from Lesson 04
- `Lesson05BrainStructure.jsx` - Interactive brain structure explorer
- `Lesson05Localization.jsx` - Functional areas details
- `Lesson05UnderstandingCheck.jsx` - 5 randomized assessment questions ⭐
- `Lesson05BrainMapping.jsx` - Interactive scenario matching game
- `Lesson05EvidenceGrid.jsx` - Research studies display
- `Lesson05CritiqueGrid.jsx` - Evaluation with tabs
- `Lesson05EssayPlan.jsx` - 8-mark essay structure

## ✅ Validation Checklist

- ✓ All 8 components created for Lesson 05
- ✓ Understanding Check has exactly 5 questions (3 scenario + 2 matching)
- ✓ All answers randomized using useMemo and shuffleArray
- ✓ Do Now Quiz tests ONLY Lesson 04 content (Hebb's theory)
- ✓ Consistent yellow color theme throughout Lesson 05
- ✓ All components accept isPresentation prop
- ✓ Presentation mode functional
- ✓ App.jsx integration complete
- ✓ 10 slides total in Lesson 05

## 🎓 Pedagogical Principles

1. **Spaced Retrieval** - Do Now reviews prior learning
2. **Randomized Assessment** - Prevents answer position memorization
3. **Active Learning** - Interactive simulations
4. **Research-Based** - Peer-reviewed studies
5. **Critical Thinking** - Evaluation section
6. **Exam Readiness** - Structured essay plans

## 📝 Future Development

- Complete lessons 1-4 and 6-10
- Add more interactive simulations
- Include video content
- Progress tracking
- Student accounts
- Teacher dashboard

## 📄 License

Educational use only.
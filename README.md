# FBR Sourcing Agent - AI-Powered Candidate Filtering for Hiring Hub

A Vibe Coding prototype that helps recruiters intelligently filter and evaluate job candidates using AI. This tool integrates with Meta's wearables-ape.io LLM API to automatically categorize candidates as "Qualified," "Pending Review," or "Not Qualified" based on customizable requirements.

**Current Status:** ✅ **Beta - Ready for Testing** (90% Complete)

## 📦 Publishing Options

This prototype is **ready to deploy** as a Beta version. You have 2 publishing options:

### **Option 1: Local Sharing** (Immediate)
Simply share the project folder with colleagues:
1. Copy the entire project folder to a shared location
2. Recipients open `index.html` in Chrome
3. Each user completes their own API key setup (one-time)
4. Works immediately with no infrastructure setup

### **Option 2: GitHub Pages** (Recommended)
Deploy to GitHub Enterprise for easy access:

1. **Push to GitHub Enterprise:**
   ```bash
   cd "/Users/juddeliasoph/iCloud Drive (Archive)/Desktop/JUDD/AI Projects/Vibe_Coding _Project_juddv1"
   git init
   git add .
   git commit -m "Initial commit - FBR Sourcing Agent Beta"
   git remote add origin <your-github-enterprise-repo-url>
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/` (root)
   - Save

3. **Access URL:**
   - Your app will be available at: `https://<your-username>.github.io/<repo-name>/`
   - Share this URL with colleagues

### **Beta Testing Recommendations:**
- ✅ Start with 3-5 recruiters for initial feedback
- ✅ Focus on the AI filtering accuracy
- ✅ Gather feedback on UI/UX improvements
- ✅ Validate the "good from great to hard no" separation works
- ✅ After 1-2 weeks, expand or migrate to Option B (real Hiring Hub integration)

---

## 📋 Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [API Configuration](#api-configuration)
- [Usage Guide](#usage-guide)
- [Development](#development)
- [Structured Memories RecordID](#structured-memories-recordid)
- [Publishing Options](#publishing-options)
- [Original Prompt](#original-prompt)

---

## ✨ Features

### ✅ Core Features (Implemented - 90%)
- **API Key Setup Flow**: One-time secure setup for wearables-ape.io API access
- **Mock Candidate Data**: 10 realistic candidate profiles tailored for AI Server Engineer - BigBox role
- **AI-Powered Filtering**: Uses `gpt-4o-mini` to evaluate candidates against custom requirements
- **Intelligent Categorization**:
  - ✅ **Qualified**: Meets all must-haves + 50%+ nice-to-haves
  - ⚠️ **Pending Review**: Meets all must-haves but <50% nice-to-haves
  - ❌ **Not Qualified**: Missing any must-have requirements
- **Chatbot Interface**: Floating AI assistant for inputting requirements and filtering candidates
- **FBR Profile Overlay**: View candidate FBR profiles in an overlay (not new tab) with iframe
- **Share Resume Review**: Generate shareable FBR Resume Review links with one-click copy
- **Bulk Actions**:
  - Multi-select candidates with checkboxes
  - Bulk reject with confirmation dialog
  - Bulk export to CSV
  - Clear selection
- **User Profile Display**: Shows your name, title, and Meta profile picture (top-right)
- **Role Title Display**: Shows current role being filtered (AI Server Engineer - BigBox)
- **Candidate Dashboard**: Clean, Hiring Hub-inspired UI for browsing candidates
- **Detailed Candidate Profiles**: Full view of experience, education, skills, publications, and AI evaluation
- **Filter Controls**: Toggle between different candidate categories
- **Real-time Progress**: Live progress updates during batch AI evaluation

### 📋 Planned Enhancements (10%)
- Expand to 25-30 mock candidates (currently 10)
- Real Hiring Hub API integration (Option B - Production)
- Mobile responsive design polish

---

## 🛠 Technologies

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **AI/LLM**: `gpt-4o-mini` via wearables-ape.io API
- **Styling**: CSS Grid/Flexbox, CSS Custom Properties
- **Images**: picsum.photos for placeholder avatars
- **Analytics**: Google Analytics (Tag: G-Q98010P7LZ)

---

## 📁 Project Structure

```
fbr-sourcing-agent/
├── index.html              # Main application HTML
├── README.md               # This file
├── css/
│   ├── styles.css          # Global styles and reset
│   ├── dashboard.css       # Dashboard layout and components
│   ├── chatbot.css         # Chatbot overlay styles
│   └── components.css      # Reusable UI component styles
├── js/
│   ├── app.js              # Main app initialization
│   ├── api.js              # Wearables-ape.io API client
│   ├── auth.js             # API key authentication flow
│   ├── data.js             # Mock candidate data
│   ├── ai-filter.js        # AI-powered candidate evaluation
│   ├── chatbot.js          # Chatbot UI and interaction logic
│   ├── candidates.js       # Candidate list/detail rendering
│   ├── dashboard.js        # Dashboard-level functionality
│   └── utils.js            # Utility functions
└── data/
    └── (Reserved for future data files)
```

---

## 🚀 Getting Started

### Prerequisites
- Modern web browser (tested on latest Google Chrome on macOS)
- Meta employee account with access to wearables-ape.io
- API key from [https://wearables-ape.io/settings/api-keys](https://wearables-ape.io/settings/api-keys)

### Installation

1. **Clone or download this repository** to your local machine

2. **Open the application**:
   - Simply open `index.html` in Google Chrome
   - Or use a local server (recommended):
     ```bash
     # Python 3
     python3 -m http.server 8000

     # Then open: http://localhost:8000
     ```

3. **Complete the one-time API key setup**:
   - On first launch, you'll see the API Key Setup modal
   - Follow the instructions to obtain and validate your wearables-ape.io API key
   - Your key is securely stored in browser localStorage and validated daily

4. **Start filtering candidates**!

---

## 🧠 How It Works

### 1. API Key Authentication
- API key is stored in `localStorage` under key `ape-api-key`
- Daily validation ensures the key remains valid
- All API calls use Bearer token authentication

### 2. Mock Candidate Data
The application includes 8 realistic candidate profiles:
- **Sarah Chen** - Senior ML Engineer (PhD, 8 years experience)
- **Michael Rodriguez** - Full-stack Engineer (6 years experience)
- **Emily Johnson** - Data Scientist (5 years experience)
- **David Kim** - ML Research Scientist (PhD, 7 years experience)
- **Amanda Martinez** - Junior Software Engineer (2 years experience)
- **James Wilson** - DevOps Engineer (4 years experience)
- **Lisa Anderson** - Product Manager (3 years experience)
- **Robert Taylor** - Backend Engineer (7 years experience)

### 3. AI Evaluation Process

**System Prompt**:
The AI acts as an expert technical recruiter, evaluating candidates against specific requirements.

**Evaluation Flow**:
1. User inputs "Must Have" and "Nice to Have" requirements via chatbot
2. For each candidate, the AI receives:
   - Must-have requirements (hard requirements)
   - Nice-to-have requirements (preferred qualifications)
   - Full candidate profile (summary, experience, education, skills, publications)
3. AI returns structured JSON evaluation:
   ```json
   {
     "category": "qualified" | "pending" | "not_qualified",
     "reasoning": "Brief explanation...",
     "mustHaveScore": 0-100,
     "niceToHaveScore": 0-100,
     "strengths": ["strength1", "strength2"],
     "concerns": ["concern1", "concern2"]
   }
   ```

**Rate Limiting**:
- API calls are limited to 1 per second per model
- Batch processing respects rate limits automatically
- Progress updates shown during evaluation

---

## 🔧 API Configuration

### Endpoint
```
https://api.wearables-ape.io/models/v1/chat/completions
```

### Model
```javascript
model: 'gpt-4o-mini'  // Fast and cost-efficient for candidate evaluation
```

### Example API Call
```javascript
const response = await fetch('https://api.wearables-ape.io/models/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: CANDIDATE_EVALUATION_SYSTEM_PROMPT },
      { role: 'user', content: userPrompt }
    ],
    max_tokens: 1000,
    temperature: 0.3
  })
});
```

---

## 📖 Usage Guide

### Step 1: Launch the Application
Open `index.html` in your browser. The API Key Setup modal will appear on first launch.

### Step 2: Set Up Your API Key
1. Visit [https://wearables-ape.io/consent](https://wearables-ape.io/consent) (if first time)
2. Get your API key from [https://wearables-ape.io/settings/api-keys](https://wearables-ape.io/settings/api-keys)
3. Paste the key into the setup modal and click "Save"
4. The app will validate your key and reload

### Step 3: View Candidates
- Browse the 8 mock candidates in the left sidebar
- Click on any candidate to view their full profile
- See experience, education, skills, and more

### Step 4: Filter with AI
1. Click the **AI Assistant** button (bottom-right floating button)
2. Enter your requirements:
   - **Must Have**: Essential qualifications (e.g., "5+ years Python, ML experience, PhD in Computer Science")
   - **Nice to Have**: Preferred qualifications (e.g., "Published research, startup experience")
3. Click **Filter Candidates**
4. Watch the progress as AI evaluates each candidate
5. Results appear automatically with candidates categorized

### Step 5: Review Results
- Use the filter checkboxes to view different categories:
  - ✅ Qualified
  - ⚠️ Pending Review
  - ❌ Not Qualified
- Click on any candidate to see their AI evaluation:
  - Must-Have Score (0-100)
  - Nice-to-Have Score (0-100)
  - Reasoning
  - Strengths
  - Concerns

---

## 💻 Development

### Console Logging
Extensive logging is implemented throughout the application:
```
[App] FBR Sourcing Agent starting up...
[Auth] Initializing authentication flow...
[API] Making chat completion request
[AI-Filter] Evaluating candidate: Sarah Chen
[Chatbot] Filter submit clicked
[Candidates] Rendering candidate list
```

### Debugging
1. Open Chrome DevTools (Cmd+Option+I on Mac)
2. Check the Console tab for detailed logs
3. All API calls log full payloads and responses
4. Error states are clearly logged

### Local Development
```bash
# Serve locally
python3 -m http.server 8000

# Open in browser
open http://localhost:8000
```

### Code Organization
- **Modular JavaScript**: Each module has a single responsibility
- **Extensive Comments**: All functions are documented
- **Console Logging**: Every significant step is logged
- **Error Handling**: Try/catch blocks with detailed error logging

---

## 🗄 Structured Memories RecordID

This application uses the following RecordID prefix for cloud storage via the wearables-ape.io Structured Memories API:

**RecordID Prefix**: `fbr-sourcing-agent`

**Example RecordIDs**:
- `fbr-sourcing-agent-filter_history` - Past filter requirements
- `fbr-sourcing-agent-user_settings` - User preferences
- `fbr-sourcing-agent-candidate_notes` - Custom notes on candidates

---

## 📝 Original Prompt

### Build me an FBR sourcing agent:

I filter a lot of hiring hub applicants and want to ensure I don't miss any hidden gems but also that I'm able to separate the qualified people from the people that don't meet the minimum qualifications.

As such, I need a tool that can sift through both inbound applicants and referrals and separate them into a "qualified" pile and a "not qualified" pile. Both would stay as potentially recruitable candidates in the ATS and would not be auto-rejected.

I want to be able to use a chatbot overlay to tell it the must haves and nice to haves and to have it filter that way. Using the FBR prototype I shared with you in this chat (which I can also share again), can you ensure this looks like hiring hub? I also want to be able to share candidates in resume reviews and I also want to be able to bulk reject if I want to.

Use mock candidate data so we can easily test that the sifting logic works correctly. The mock candidates can be from an old role we filled and all be people that were "not contacted" in Hiring Hub. Use whatever use case, role, and candidate profiles you want for testing.

I need this to work at being able to separate the good from great to the hard no candidate. I want to start with the easiest good faith effort route to ensure this can work for evaluating candidates. Path 1 seems to be the easiest. If we can prove this works, I'll build in hiring hub as a tool I create.

---

**Protohub fullscreen deployment: true**

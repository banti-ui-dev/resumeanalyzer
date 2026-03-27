A simple AI-powered tool that helps recruiters quickly analyze resumes, ask questions, and capture important insights.
App work
    Upload a PDF resume
    Extract and display readable content
    Ask questions about the candidate
    Get AI-generated answers based only on the resume
    Use suggested questions or type your own
    Save (flag) important insights for later

Tech Stack
    Next.js 14 (App Router)
    TypeScript
    React (Client + Server Components)
    Zustand (State Management)
    Tailwind CSS
    OpenAI API
    pdfjs-dist (PDF parsing)

Setup
    git clone  - https://github.com/banti-ui-dev/resumeanalyzer.git
    cd resumeanalyzer
    npm install
    .env.local :  OPENAI_API_KEY=your_api_key_here

Run the app 
    npm run dev
    App will run on - http://localhost:3000

Limitations
    Complex PDF layouts may not parse perfectly
    No backend persistence (data is session-based)

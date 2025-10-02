# Repository Separation Plan

## Current Situation
- Single integrated system with both Case Management and AI Document Processing
- Assignment requires 2 separate GitHub repos + 2 demo videos
- Need to split functionality while maintaining completeness

## Repository 1: Case Management System
**Repository Name:** `legal-case-management-system`

### Core Features to Include:
- Court case search and filtering
- Cause list management and downloads
- Recent searches tracking
- Google Drive integration for document storage
- WhatsApp notifications (optional, can be disabled for demo)
- Clean, professional legal case management UI

### Files to Include:
```
/
├── package.json (remove AI dependencies)
├── README.md (focus on case management features)
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   └── ui/ (all UI components)
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Index.tsx
│   │   └── court/ (all court-related pages)
│   │       ├── CauseList.tsx
│   │       ├── CourtHome.tsx
│   │       ├── CourtSearch.tsx
│   │       └── RecentSearches.tsx
│   └── lib/
│       └── utils.ts
├── app/ (FastAPI backend)
│   ├── main.py (remove AI endpoints)
│   ├── models/ (case management models only)
│   ├── services/
│   │   ├── drive_service.py
│   │   ├── whatsapp_service.py
│   │   └── court_service.py
│   └── routers/
│       ├── court.py
│       └── drive.py
└── requirements.txt (remove AI libraries)
```

### Demo Video 1 Focus:
- Court case search functionality
- Cause list downloads and filtering
- Google Drive document organization
- Professional legal workflow demonstration

## Repository 2: AI Document Processing System
**Repository Name:** `legal-ai-document-processor`

### Core Features to Include:
- Document upload and text extraction (PDF, Word, Images)
- AI-powered legal document summarization
- Key information extraction (parties, dates, case numbers)
- Case relevance analysis
- Legal entity recognition
- Document classification

### Files to Include:
```
/
├── package.json (focus on document upload UI)
├── README.md (focus on AI processing features)
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   └── ui/ (minimal UI components)
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Index.tsx
│   │   └── ai/ (new AI-focused pages)
│   │       ├── DocumentUpload.tsx
│   │       ├── ProcessingResults.tsx
│   │       └── AnalysisHistory.tsx
│   └── lib/
│       └── utils.ts
├── app/ (FastAPI backend)
│   ├── main.py (AI endpoints only)
│   ├── models/ (AI processing models only)
│   ├── services/
│   │   └── ai_service.py (full implementation)
│   └── routers/
│       └── ai.py
├── requirements.txt (AI libraries focus)
├── sample_documents/ (demo legal documents)
└── tests/
    └── test_ai_service.py
```

### Demo Video 2 Focus:
- Document upload and text extraction
- AI summarization capabilities
- Key information extraction results
- Case relevance analysis scoring
- Legal entity recognition accuracy

## Implementation Strategy:

### Step 1: Create Repository 1 (Case Management)
1. Copy current project to new folder: `legal-case-management-system`
2. Remove AI-related dependencies from package.json and requirements.txt
3. Remove AI service files and endpoints
4. Update README.md to focus on case management
5. Clean up navigation to remove AI features
6. Test core case management functionality

### Step 2: Create Repository 2 (AI Document Processing)
1. Copy current project to new folder: `legal-ai-document-processor`
2. Remove court-specific pages and services
3. Keep only AI service and related functionality
4. Create new UI pages for document processing
5. Add sample legal documents for demo
6. Update README.md to focus on AI capabilities
7. Test AI processing pipeline

### Step 3: Demo Video Planning
**Video 1 - Case Management (5-7 minutes):**
- Login and dashboard overview
- Court case search with filters
- Cause list download and management
- Google Drive integration demo
- Recent searches functionality
- Professional workflow showcase

**Video 2 - AI Document Processing (5-7 minutes):**
- Document upload interface
- Text extraction from various formats
- AI summarization results
- Key information extraction demo
- Case relevance analysis
- Legal entity recognition showcase

## Benefits of This Approach:
1. ✅ Meets assignment requirements (2 repos + 2 videos)
2. ✅ Each repo focuses on distinct functionality
3. ✅ Demonstrates full-stack development skills
4. ✅ Shows specialization in both areas
5. ✅ Easier to explain and demo separately
6. ✅ More impressive to showcase depth in each area

## Timeline:
- Day 1: Create Repository 1 (Case Management)
- Day 2: Create Repository 2 (AI Document Processing)
- Day 3: Record demo videos
- Day 4: Final testing and submission
# Technology Stack & Implementation Methodology

## 1. Technology Stack

### A. Programming Languages
- **TypeScript**: Primary language for both frontend and backend logic, ensuring type safety and code quality.
- **JavaScript (ES6+)**: Underlying runtime language.
- **SQL (PL/pgSQL)**: Used for database queries, stored procedures, and Row Level Security (RLS) policies.
- **HTML5 & CSS3**: Core structure and styling.
- **Python** (Planned): For future advanced ML model training and inference (fastText/BERT).

### B. Frameworks & Libraries
**Frontend:**
- **React 18**: Component-based UI library.
- **Vite**: Next-generation build tool for rapid development.
- **React Router DOM**: Client-side routing.
- **TanStack Query (React Query)**: For efficient data fetching and caching (if applicable/recommended).

**Styling & UI:**
- **Tailwind CSS**: Utility-first CSS framework for responsive design.
- **Radix UI / shadcn/ui**: Accessible, unstyled component primitives.
- **Lucide React**: Iconography.
- **Class Variance Authority (CVA)**: For managing component style variants.

**Backend & Database (BaaS):**
- **Supabase**: Open-source Firebase alternative providing:
    - **PostgreSQL**: Robust relational database.
    - **GoTrue**: Authentication service (JWT based).
    - **Realtime**: WebSocket subscriptions (for live updates).
- **Node.js**: Runtime environment for scripts and server-side logic.

### C. AI & NLP Engine
- **Current (v1.0)**: 
    - **Rule-Based NLP**: Deterministic symptom extraction using keyword mapping and regex patterns.
    - **Clinical Algorithms**: Logic-based triage engine (Red Flag detection logic).
- **Future (v2.0)**:
    - **Hybrid ML**: Integration of `fastText` for typo handling and intent classification.
    - **Deep Learning**: `ClinicalBERT` for semantic understanding of complex medical queries.

### D. Tools & Infrastructure
- **Version Control**: Git & GitHub.
- **Package Manager**: npm.
- **Linting & Formatting**: ESLint, Prettier.
- **Deployment**: Vercel/Netlify (Frontend), Supabase (Backend), Docker (Containerization for enterprise deployment).

---

## 2. Methodology & Implementation Process

The project follows an **Agile Software Development** methodology, specifically using an iterative **Phased Approach** to ensure clinical safety and rapid feedback.

### Phase 1: Requirements & Design (Concept)
- **Problem Identification**: Analyzing the gap in preliminary triage for underserved populations.
- **Clinical Validation**: Consulting medical guidelines to establish "Red Flag" logic and safe triage protocols (Green/Yellow/Red).
- **Architecture Design**: Defining the split between User Interface, Logic Layer, and Data Persistence.

### Phase 2: Core Development (MVP Construction)
- **Frontend-First Development**: Building the interactive React UI for the Symptom Checker and Dashboard.
- **Database Schema Design**: Setting up PostgreSQL tables for `users`, `doctors`, `appointments`, and `conditions`.
- **Logic Implementation**: 
    1.  Developing the NLP normalization pipeline (text -> standardized tokens).
    2.  Implementing the Scoring Engine (matching symptoms to conditions).
    3.  Creating the Triage Heuristics (determining urgency).

### Phase 3: Verification & Safety Testing
- **Unit Testing**: Testing individual functions (e.g., "Does 'high fever' trigger the correct score?").
- **Scenario Testing**: Running 40+ real-world patient scenarios (e.g., "Male, 50, Chest Pain") to verify safe output.
- **Red-Flag Validation**: Ensuring critical conditions (Heart Attack, Stroke signs) *always* trigger emergency alerts.

### Phase 4: Integration & Optimization
- **Ecosystem Integration**: Connecting the AI checker with the Appointment Booking system.
- **Performance Tuning**: Optimizing database queries and asset loading for <1s load times.
- **Responsive Adaptation**: Ensuring full functionality on mobile devices.

### Phase 5: Future Roadmap (Iterative Enhancement)
- **v1.5**: Expansion of medical knowledge base (more specialties) and mobile app release.
- **v2.0**: Integration of Machine Learning models to handle ambiguous inputs better than strict rules.

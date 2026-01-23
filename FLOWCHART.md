# CareConnect Project Flowcharts

## System Architecture

```mermaid
graph TD
    subgraph "User Interface Layer (Frontend)"
        A[React Frontend]
        A --> B[Symptom Checker]
        A --> C[Health Assistant Chatbot]
        A --> D[Results Display]
    end

    subgraph "Backend API Layer"
        E[Node.js / Express API]
        E --> F[Auth & Security]
        E --> G[Rate Limiting]
    end

    subgraph "Processing Pipeline (NLP + AI)"
        H[Processing Engine]
        H --> I[Text Normalization]
        H --> J[Symptom Extraction]
        H --> K[Red-Flag Detection]
        H --> L[Condition Scoring]
        H --> M[Explainability Layer]
    end

    subgraph "Data Layer"
        N[PostgreSQL Database]
        N --> O[Symptoms DB]
        N --> P[Conditions DB]
        N --> Q[Red Flag Rules]
        N --> R[User Sessions & Logs]
    end

    %% Connections
    A <-->|REST API| E
    E --> H
    H <--> N
```

## User Journey & Logic Flow

```mermaid
flowchart TD
    Start[User Inputs Symptoms] --> Normalization[Text Normalization]
    Normalization --> Extraction[Symptom Extraction & NLP]
    
    Extraction --> RedFlagCheck{Red Flags Detected?}
    
    RedFlagCheck -- Yes --> Emergency[CRITICAL ALERT: Call 911 / ER]
    
    RedFlagCheck -- No --> Scoring[Condition Scoring Engine]
    
    Scoring --> MatchSymptoms[Match Symptoms vs Conditions]
    MatchSymptoms --> CalcConfidence[Calculate Confidence Score]
    CalcConfidence --> Ranking[Rank by Probability]
    
    Ranking --> Triage{Triage Level}
    
    Triage -- Low --> SelfCare[Green: Self Care & Monitoring]
    Triage -- Medium --> UrgentCare[Yellow: Visit Urgent Care]
    Triage -- High --> ED[Red: Go to Emergency Dept]
    
    Emergency --> Explanation[Show Explanation & Next Steps]
    SelfCare --> Explanation
    UrgentCare --> Explanation
    ED --> Explanation
    
    Explanation --> End[End Session / Save Log]
```

## Integrated Application Flow

```mermaid
graph TD
    User([User]) --> Landing[Landing Page]
    Landing --> Auth{Authenticated?}
    
    Auth -- No --> Login[Sign In / Sign Up]
    Login --> Dashboard[User Dashboard]
    
    Auth -- Yes --> Dashboard
    
    Dashboard --> ServiceSelect{Select Service}
    
    ServiceSelect --> DocBooking[Find a Doctor]
    ServiceSelect --> SymptomCheck[AI Symptom Checker]
    ServiceSelect --> Records[Medical Records]
    
    subgraph "Doctor Booking Module"
        DocBooking --> Filter[Filter by Specialty]
        Filter --> SelectDoc[Select Doctor]
        SelectDoc --> BookSlot[Book Time Slot]
        BookSlot --> Confirm[Confirm Appointment]
    end
    
    subgraph "AI Symptom Checker Module"
        SymptomCheck --> AI_Input[Input Symptoms]
        AI_Input --> AI_Process[AI Analysis]
        AI_Process --> AI_Result[Triage Result]
        
        AI_Result -- "High Risk (Red/Yellow)" --> UrgentAction[Recommendation: See Doctor/ER]
        UrgentAction --> BookFromTriage[Book Appointment Now]
        BookFromTriage --> SelectDoc
    end
    
    Confirm --> Dashboard
    AI_Result -- "Low Risk (Green)" --> SelfCare[Self Care Advice] --> Dashboard
```

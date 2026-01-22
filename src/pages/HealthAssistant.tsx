import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Brain, Send, Bot, User, Sparkles, AlertCircle, Info, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { extractSymptoms, SYMPTOMS_DATABASE, CONDITIONS_DATABASE } from "@/services/medicalKnowledgeBase";

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
    type?: 'text' | 'warning' | 'info';
}

/**
 * Comprehensive Health Assistant with NLP-based responses
 * Uses medical knowledge base for accurate symptom analysis
 */
const HealthAssistant = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hello! I'm CareConnect AI, your dedicated health companion. I can help with wellness tips, symptom information, and health guidance. How are you feeling today?",
            sender: 'ai',
            timestamp: new Date(),
            type: 'text'
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to latest message when new messages arrive
    useEffect(() => {
        if (scrollRef.current) {
            // Use setTimeout to ensure DOM is fully updated before scrolling
            setTimeout(() => {
                if (scrollRef.current) {
                    scrollRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
                    const scrollArea = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
                    if (scrollArea) {
                        scrollArea.scrollTop = scrollArea.scrollHeight;
                    }
                }
            }, 0);
        }
    }, [messages, isTyping]);

    /**
     * Generate contextual AI response based on user input
     * Uses NLP to extract symptoms and provide relevant guidance
     */
    const generateResponse = (userInput: string): { text: string; type: 'text' | 'warning' | 'info' } => {
        const input = userInput.toLowerCase().trim();

        // Extract any symptoms from input
        const detectedSymptoms = extractSymptoms(input);

        // Check for emergency keywords
        if (input.match(/emergency|911|ambulance|severe|can't breathe|chest pain|stroke/i)) {
            return {
                text: "🚨 EMERGENCY: If you're experiencing a medical emergency, please call 911 or go to the nearest emergency room immediately. Do not rely on this chatbot for emergency situations.",
                type: 'warning'
            };
        }

        // Symptom-specific responses with expanded knowledge base
        if (detectedSymptoms.length > 0) {
            return handleSymptomQuestion(detectedSymptoms, input);
        }

        // Health advice questions
        if (input.match(/diet|nutrition|eat|food/i)) {
            return {
                text: "A balanced diet is crucial for good health. Include: lean proteins, whole grains, colorful vegetables, fruits, and healthy fats. Limit processed foods, sugar, and sodium. Drink plenty of water (8-10 glasses daily). Would you like specific dietary advice for any health condition?",
                type: 'info'
            };
        }

        if (input.match(/sleep|insomnia|can't sleep|tired|fatigue/i)) {
            return {
                text: "Good sleep hygiene is vital for health. Tips: Maintain consistent sleep schedule, avoid screens 1 hour before bed, keep room cool and dark (60-67°F), limit caffeine after 2pm, exercise regularly but not before bed, try relaxation techniques like deep breathing. Aim for 7-9 hours nightly. If insomnia persists 2+ weeks, consult a doctor.",
                type: 'info'
            };
        }

        if (input.match(/exercise|workout|fitness|sport/i)) {
            return {
                text: "Regular physical activity is essential! Recommended: 150 minutes moderate-intensity aerobic exercise weekly + strength training 2x/week. Examples: brisk walking, jogging, cycling, swimming. Start slowly and gradually increase intensity. Consult a doctor before starting new exercise programs, especially if you have existing health conditions.",
                type: 'info'
            };
        }

        if (input.match(/stress|anxiety|worried|mental health/i)) {
            return {
                text: "Mental health is as important as physical health. Stress management techniques: Deep breathing, meditation, exercise, journaling, social connection, hobbies, adequate sleep. If anxiety persists, affects daily life, or includes panic attacks, please see a mental health professional. You can also call the 988 Suicide & Crisis Lifeline anytime.",
                type: 'info'
            };
        }

        if (input.match(/vaccine|vaccination|immunization|immune/i)) {
            return {
                text: "Vaccinations are crucial for preventing serious diseases. Stay up-to-date with recommended vaccines for your age: COVID-19, flu (annual), tetanus (every 10 years), pneumonia, HPV, shingles, etc. Consult your doctor about which vaccines you need. Vaccines have been proven safe and effective.",
                type: 'info'
            };
        }

        if (input.match(/dehydration|water|drink/i)) {
            return {
                text: "Staying hydrated is vital! Guidelines: Drink 8-10 glasses of water daily, more in hot weather or with exercise. Signs of dehydration: dark urine, thirst, fatigue, dizziness, headache. Electrolyte drinks help after intense exercise. Coffee and tea count toward hydration but don't replace water. Listen to your body's thirst cues.",
                type: 'info'
            };
        }

        if (input.match(/allergy|allergies|itching|rash|hives/i)) {
            return {
                text: "Common allergies and management: Avoid known allergens, use antihistamines (OTC like cetirizine, loratadine), nasal sprays, or decongestants. For severe reactions (throat swelling, difficulty breathing), use EpiPen and call 911. Keep allergy medication available. Consult an allergist for severe or multiple allergies. They can perform testing and recommend immunotherapy.",
                type: 'info'
            };
        }

        if (input.match(/heart|cardiac|blood pressure|hypertension/i)) {
            return {
                text: "Cardiovascular health is critical. Prevention: Regular exercise, healthy diet (low sodium, high fiber), maintain healthy weight, manage stress, don't smoke, limit alcohol, monitor blood pressure (target <120/80 mmHg). See a cardiologist if you have chest pain, shortness of breath, palpitations, or family history of heart disease.",
                type: 'info'
            };
        }

        if (input.match(/diabetes|blood sugar|glucose/i)) {
            return {
                text: "Diabetes management: Monitor blood sugar levels, eat balanced meals with fiber and lean protein, exercise regularly, maintain healthy weight, limit sugary drinks. If diabetic: Take medications as prescribed, check feet daily, get regular eye exams, manage stress. Prediabetic? Lifestyle changes can prevent progression. Consult an endocrinologist.",
                type: 'info'
            };
        }

        if (input.match(/medication|medicine|prescription|drug|side effect/i)) {
            return {
                text: "About medications: Always take as prescribed. Tell your doctor about all medications/supplements to avoid interactions. Common side effects usually subside. Report severe side effects immediately. Store safely, check expiration dates, don't share prescriptions. Ask your pharmacist about proper use. Read labels carefully. Never stop medications without doctor approval.",
                type: 'info'
            };
        }

        if (input.match(/leg.*pain|legs.*hurt|walking.*pain|muscle.*leg|leg.*ache|can't.*walk|trouble.*walking|limping|leg.*weakness/i)) {
            return {
                text: "Leg pain can have multiple causes: muscle strain from overuse/exercise, poor circulation, nerve compression, arthritis, or injury. Management depends on the cause:\n\n• Rest and elevation - Take pressure off legs\n• Ice or heat - Ice for 48 hours if acute injury, heat for stiffness\n• Pain relief - Over-the-counter ibuprofen or acetaminophen\n• Compression - Wear supportive socks or wrap\n• Gentle stretching - After acute pain subsides\n• Gradual activity - Return slowly to normal movement\n\n⚠️ Seek immediate care if: severe swelling, signs of DVT (calf swelling + pain), or unable to bear weight. See a doctor if pain persists over 2 weeks.",
                type: 'info'
            };
        }

        if (input.match(/muscle.*ache|muscle.*pain|sore.*muscle|myalgia|body.*ache|joint.*pain|arthritis|stiffness/i)) {
            return {
                text: "Muscle and joint pain management:\n\n• Rest - Allow affected area to recover\n• RICE method - Rest, Ice, Compression, Elevation\n• Over-the-counter pain relief - Ibuprofen (anti-inflammatory) or acetaminophen\n• Heat therapy - After 48 hours, use heat for stiffness\n• Gentle stretching - Prevent muscle tightness\n• Gradual exercise - Low-impact activities like swimming or walking\n• Hydration - Helps with muscle recovery\n\nCommon causes: overuse, poor posture, aging, arthritis, viral illness. Most improve within 1-2 weeks. See a doctor if: severe pain, swelling, inability to move, or pain lasting over 2 weeks.",
                type: 'info'
            };
        }

        // General wellness questions
        if (input.match(/wellness|health|healthy|well-being|preventive/i)) {
            return {
                text: "Holistic wellness includes: Regular exercise, balanced nutrition, adequate sleep (7-9 hrs), stress management, social connections, preventive care (annual checkups), avoiding harmful habits (smoking, excess alcohol). Small consistent changes create big health improvements. What specific aspect of wellness interests you?",
                type: 'info'
            };
        }

        // Greeting and general responses
        if (input.match(/hello|hi|hey|how are you|what's up/i)) {
            return {
                text: "Hello! I'm here to help. You can ask me about symptoms, health conditions, wellness tips, or any health-related questions. How can I assist you today?",
                type: 'text'
            };
        }

        if (input.match(/thank|thanks|appreciate|grateful/i)) {
            return {
                text: "You're welcome! I'm always here to help. Feel free to ask any other health questions. Remember: this chatbot provides general information - always consult healthcare professionals for medical decisions.",
                type: 'text'
            };
        }

        if (input.match(/bye|goodbye|see you|take care/i)) {
            return {
                text: "Take care! Remember to prioritize your health and wellness. Don't hesitate to reach out if you have any health concerns. See you next time!",
                type: 'text'
            };
        }

        // Default response for unmatched queries
        return {
            text: "That's an interesting question. While I'm an AI focused on health information, if your question is related to health symptoms or wellness, I'd be happy to help. Could you provide more health-specific details? Or you can ask me about: diet, exercise, sleep, stress, vaccinations, allergies, heart health, diabetes, or any specific symptoms.",
            type: 'text'
        };
    };

    /**
     * Handle symptom-related questions with detailed responses
     */
    const handleSymptomQuestion = (detectedSymptoms: string[], userInput: string): { text: string; type: 'text' | 'warning' | 'info' } => {
        const symptomNames = detectedSymptoms.map(id => SYMPTOMS_DATABASE[id]?.name).join(', ');
        
        // Find matching conditions
        const matchingConditions = CONDITIONS_DATABASE.filter(condition =>
            detectedSymptoms.some(sym => condition.symptoms.includes(sym))
        );

        if (matchingConditions.length > 0) {
            const topCondition = matchingConditions[0];
            let response = `I detected: ${symptomNames}.\n\nThis could indicate ${topCondition.name}:\n- ${topCondition.description}\n\nRecommendations:\n`;
            
            response += topCondition.recommendations.slice(0, 3).map((rec, i) => `${i + 1}. ${rec}`).join('\n');
            
            response += `\n\nDuration: ${topCondition.duration}\n⚠️ Consult a healthcare professional for accurate diagnosis and treatment.`;
            
            return {
                text: response,
                type: topCondition.redFlag ? 'warning' : 'info'
            };
        }

        return {
            text: `I identified: ${symptomNames}.\n\nWhile I have information on this, I recommend:\n1. See a doctor if symptoms persist over a week\n2. Monitor for any pattern changes\n3. Stay hydrated and get rest\n4. Avoid self-diagnosis\n\nBook a consultation with a professional for proper evaluation.`,
            type: 'info'
        };
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue("");
        setIsTyping(true);

        // Simulate thinking time with response generation
        setTimeout(() => {
            const { text, type } = generateResponse(userMessage.text);
            
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                text,
                sender: 'ai',
                timestamp: new Date(),
                type
            };

            setMessages(prev => [...prev, aiMessage]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="h-screen w-screen bg-gradient-to-b from-background to-secondary/20 flex flex-col overflow-hidden">
            <main className="flex-1 flex flex-col overflow-hidden pt-20 pb-0">
                {/* Header Area - Fixed */}
                <div className="text-center mb-4 space-y-2 animate-fade-in px-4">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-2">
                        <Sparkles className="w-4 h-4" />
                        AI-Powered Wellness
                    </div>
                    <h1 className="text-3xl font-black tracking-tight">Health <span className="text-primary">Assistant</span></h1>
                    <p className="text-muted-foreground text-sm">Your 24/7 personalized companion for health guidance and wellness.</p>
                </div>

                {/* Chat Container - Full Height Flex */}
                <Card className="flex-1 border-none shadow-2xl glass-card overflow-hidden flex flex-col mx-4 mb-4 animate-fade-up">
                    <CardHeader className="border-b border-border/50 bg-background/50 backdrop-blur-md py-4 flex-shrink-0">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <Avatar className="w-10 h-10 border-2 border-primary/20 bg-primary/10">
                                        <AvatarImage src="/ai-avatar.png" />
                                        <AvatarFallback className="text-primary italic font-bold">CC</AvatarFallback>
                                    </Avatar>
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                                </div>
                                <div>
                                    <CardTitle className="text-base font-bold">CareConnect AI</CardTitle>
                                    <p className="text-[10px] text-green-600 font-bold flex items-center gap-1 uppercase tracking-widest">
                                        Online & Active
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-lg">
                                    <Info className="w-3 h-3" />
                                    General Info Only
                                </div>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
                        <div className="flex-1 overflow-y-auto p-6" ref={scrollRef}>
                            <div className="space-y-6">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                                        <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                            <Avatar className={`w-8 h-8 rounded-xl flex-shrink-0 ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                                                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                            </Avatar>
                                            <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${msg.sender === 'user'
                                                ? 'bg-primary text-primary-foreground rounded-tr-none'
                                                : msg.type === 'warning'
                                                    ? 'bg-red-50 text-red-900 rounded-tl-none border border-red-200'
                                                    : msg.type === 'info'
                                                        ? 'bg-blue-50 text-blue-900 rounded-tl-none border border-blue-200'
                                                        : 'bg-muted/80 backdrop-blur-sm text-foreground rounded-tl-none border border-border/50'
                                                }`}>
                                                {msg.text}
                                                <div className={`mt-2 text-[10px] opacity-50 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {isTyping && (
                                    <div className="flex justify-start animate-pulse">
                                        <div className="flex gap-3 max-w-[80%]">
                                            <Avatar className="w-8 h-8 rounded-xl bg-muted text-muted-foreground flex-shrink-0">
                                                <Bot className="w-4 h-4" />
                                            </Avatar>
                                            <div className="bg-muted/50 p-4 rounded-2xl rounded-tl-none">
                                                <div className="flex gap-1.5 items-center">
                                                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                                                    <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-75"></span>
                                                    <span className="w-1.5 h-1.5 bg-primary/80 rounded-full animate-bounce delay-150"></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Warning Banner - Sticky */}
                        <div className="px-6 py-2 bg-yellow-50/50 border-t border-yellow-100 flex items-center gap-2 text-[11px] text-yellow-800 font-medium flex-shrink-0">
                            <AlertCircle className="w-3 h-3 flex-shrink-0" />
                            Not a replacement for professional medical consultation. Seek immediate emergency care for critical symptoms.
                        </div>

                        {/* Input Area - Fixed */}
                        <div className="p-4 border-t border-border/50 bg-background/50 backdrop-blur-md flex-shrink-0">
                            <div className="flex gap-3 items-center">
                                <div className="flex-1 relative group">
                                    <Input
                                        placeholder="Ask about symptoms, health conditions, or wellness tips..."
                                        className="h-14 rounded-2xl pl-6 pr-14 border-border/50 focus-visible:ring-primary shadow-inner bg-background"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary/20"></div>
                                    </div>
                                </div>
                                <Button
                                    size="icon"
                                    className="w-14 h-14 rounded-2xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 flex-shrink-0"
                                    onClick={handleSend}
                                    disabled={isTyping}
                                >
                                    <Send className="w-6 h-6" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer info/tags - Sticky */}
                <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] px-4 pb-4 opacity-60 font-bold uppercase tracking-widest text-muted-foreground flex-shrink-0">
                    <span className="flex items-center gap-1"><Brain className="w-3 h-3" /> AI Analysis</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Certified Content</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                    <span className="flex items-center gap-1 font-bold">HIPAA Secure</span>
                </div>
            </main>
        </div>
    );
};

export default HealthAssistant;

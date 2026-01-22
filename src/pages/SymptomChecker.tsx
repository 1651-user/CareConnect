import { useState } from "react";
import { Brain, AlertCircle, CheckCircle, Loader2, Stethoscope, ArrowRight, RefreshCw, AlertTriangle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  extractSymptoms,
  checkRedFlags,
  findMatchingConditions,
  calculateConfidence,
  buildExplanation,
  SYMPTOMS_DATABASE,
} from "@/services/medicalKnowledgeBase";

interface SymptomResult {
    condition: string;
    probability: number;
    severity: "low" | "medium" | "high";
    description: string;
    recommendations: string[];
    explanation: string;
    confidence: number;
    requiresEmergency: boolean;
}

interface RedFlagAlert {
  name: string;
  action: "emergency" | "urgent" | "escalate";
  message: string;
  followUp: string[];
}

const getSeverityColor = (severity: "low" | "medium" | "high") => {
    switch (severity) {
        case "low":
            return "bg-green-100 text-green-700 border-green-200";
        case "medium":
            return "bg-amber-100 text-amber-700 border-amber-200";
        case "high":
            return "bg-red-100 text-red-700 border-red-200";
    }
};

const getSeverityBg = (severity: "low" | "medium" | "high") => {
    switch (severity) {
        case "low":
            return "bg-green-50";
        case "medium":
            return "bg-amber-50";
        case "high":
            return "bg-red-50";
    }
};

const getSeverityIcon = (severity: "low" | "medium" | "high") => {
    switch (severity) {
        case "low":
            return <CheckCircle className="w-5 h-5 text-green-600" />;
        case "medium":
            return <AlertTriangle className="w-5 h-5 text-amber-600" />;
        case "high":
            return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
};

const SymptomChecker = () => {
    const [symptoms, setSymptoms] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState<SymptomResult[] | null>(null);
    const [redFlags, setRedFlags] = useState<RedFlagAlert[] | null>(null);
    const [extractedSymptoms, setExtractedSymptoms] = useState<string[]>([]);

    const handleAnalyze = async () => {
        if (!symptoms.trim()) return;

        setIsAnalyzing(true);
        setResults(null);
        setRedFlags(null);
        setExtractedSymptoms([]);

        await new Promise(resolve => setTimeout(resolve, 1500));

        const detected = extractSymptoms(symptoms);
        setExtractedSymptoms(detected);

        const flaggedRules = checkRedFlags(detected);
        if (flaggedRules.length > 0) {
            setRedFlags(flaggedRules.map(rule => ({
                name: rule.name,
                action: rule.action,
                message: rule.message,
                followUp: rule.followUp
            })));
        }

        const conditions = findMatchingConditions(detected);
        
        if (detected.length === 0) {
            const result: SymptomResult = {
                condition: "Unable to Detect Specific Condition",
                probability: 0,
                severity: "low",
                description: "The system could not identify specific symptoms. Try using terms like: headache, fever, cough, chest pain, fatigue, nausea, vomiting, etc.",
                recommendations: [
                    "Try describing symptoms using common medical terms",
                    "Include location of any pain or discomfort",
                    "Mention duration of symptoms (hours, days, weeks)",
                    "Note any accompanying symptoms"
                ],
                explanation: "No recognized symptoms detected. Please provide more specific symptom information.",
                confidence: 0,
                requiresEmergency: false
            };
            setResults([result]);
        } else if (conditions.length === 0) {
            const result: SymptomResult = {
                condition: "Symptom Review",
                probability: 100,
                severity: "low",
                description: `Detected: ${detected.map(id => SYMPTOMS_DATABASE[id]?.name).join(', ')}. This combination warrants professional medical evaluation.`,
                recommendations: [
                    "Keep a symptom diary noting when they occur",
                    "Note any triggers or patterns",
                    "Stay hydrated and get adequate rest",
                    "Schedule an appointment with your doctor",
                    "Seek emergency care if symptoms worsen significantly"
                ],
                explanation: `Detected symptoms: ${detected.map(id => SYMPTOMS_DATABASE[id]?.name).join(', ')}`,
                confidence: 60,
                requiresEmergency: false
            };
            setResults([result]);
        } else {
            const triageResults: SymptomResult[] = conditions.slice(0, 3).map((condition, index) => {
                const matchCount = condition.symptoms.filter(sym => detected.includes(sym)).length;
                const confidence = calculateConfidence(matchCount, condition.symptoms.length);
                
                return {
                    condition: condition.name,
                    probability: Math.round(confidence),
                    severity: index === 0 ? (confidence > 70 ? "medium" : "low") : "low",
                    description: condition.description,
                    recommendations: condition.recommendations,
                    explanation: buildExplanation(condition, detected, confidence),
                    confidence: Math.round(confidence),
                    requiresEmergency: condition.requiresEmergency
                };
            });

            setResults(triageResults);
        }

        setIsAnalyzing(false);
    };

    const handleReset = () => {
        setSymptoms("");
        setResults(null);
        setRedFlags(null);
        setExtractedSymptoms([]);
    };

    return (
        <div className="min-h-screen">
            <main className="pt-24 pb-16">
                {/* Header Section */}
                <section className="hero-gradient py-16">
                    <div className="container mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 mb-6">
                            <span className="px-4 py-2 rounded-full glass-card text-primary text-sm font-medium flex items-center gap-2">
                                <Brain className="w-4 h-4" />
                                Advanced AI Health Analysis
                            </span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                            Symptom <span className="bg-gradient-to-r from-primary to-teal-600 bg-clip-text text-transparent">Checker</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Describe your symptoms and get instant AI-powered health insights with confidence scoring and safety checks.
                        </p>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-12 wellness-gradient">
                    <div className="container mx-auto px-4 max-w-4xl">
                        {/* Symptom Input */}
                        <Card className="glass-card border-0 shadow-wellness mb-8">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Stethoscope className="w-5 h-5 text-primary" />
                                    Describe Your Symptoms
                                </CardTitle>
                                <CardDescription>
                                    Example: "headache and fever for 2 days, persistent dry cough, feeling fatigued"
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Textarea
                                    placeholder="Describe what you're experiencing... Include symptoms, duration, severity, and other relevant information..."
                                    value={symptoms}
                                    onChange={(e) => setSymptoms(e.target.value)}
                                    className="min-h-[150px] text-base transition-wellness focus:shadow-wellness"
                                    disabled={isAnalyzing}
                                />
                                <div className="flex gap-3">
                                    <Button
                                        onClick={handleAnalyze}
                                        disabled={!symptoms.trim() || isAnalyzing}
                                        className="flex-1 transition-wellness hover:scale-[1.02]"
                                    >
                                        {isAnalyzing ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Analyzing...
                                            </>
                                        ) : (
                                            <>
                                                <Brain className="w-4 h-4 mr-2" />
                                                Analyze Symptoms
                                            </>
                                        )}
                                    </Button>
                                    {(symptoms || results) && (
                                        <Button
                                            variant="outline"
                                            onClick={handleReset}
                                            disabled={isAnalyzing}
                                            className="transition-wellness"
                                        >
                                            <RefreshCw className="w-4 h-4 mr-2" />
                                            Reset
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Loading State */}
                        {isAnalyzing && (
                            <Card className="glass-card border-0 shadow-wellness animate-fade-up">
                                <CardContent className="py-12 text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center animate-health-pulse">
                                        <Brain className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">Analyzing Your Symptoms</h3>
                                    <p className="text-muted-foreground">Running AI analysis with safety checks...</p>
                                </CardContent>
                            </Card>
                        )}

                        {/* Results */}
                        {results && !isAnalyzing && (
                            <div className="space-y-6 animate-fade-up">
                                {/* Disclaimer */}
                                <Card className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/20">
                                    <CardContent className="py-4">
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                            <p className="text-sm text-amber-800 dark:text-amber-200">
                                                <strong>Medical Disclaimer:</strong> This is AI-generated information for educational purposes only. Not a substitute for professional medical diagnosis or treatment.
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Red Flag Alerts */}
                                {redFlags && redFlags.length > 0 && (
                                    <div className="space-y-4">
                                        {redFlags.map((flag, idx) => (
                                            <Card
                                                key={idx}
                                                className={
                                                    flag.action === "emergency"
                                                        ? "border-red-400 bg-red-50/50 dark:bg-red-950/20"
                                                        : "border-orange-400 bg-orange-50/50 dark:bg-orange-950/20"
                                                }
                                            >
                                                <CardContent className="py-4">
                                                    <div className="flex items-start gap-3">
                                                        {flag.action === "emergency" ? (
                                                            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5 animate-pulse" />
                                                        ) : (
                                                            <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                                                        )}
                                                        <div className="flex-1">
                                                            <p className={
                                                                flag.action === "emergency"
                                                                    ? "font-bold text-red-800 dark:text-red-200"
                                                                    : "font-bold text-orange-800 dark:text-orange-200"
                                                            }>
                                                                {flag.message}
                                                            </p>
                                                            {flag.action === "emergency" && (
                                                                <div className="mt-3 flex gap-2">
                                                                    <Button className="bg-red-600 hover:bg-red-700" size="sm">
                                                                        🚨 Call Emergency (911)
                                                                    </Button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                )}

                                {/* Extracted Symptoms */}
                                {extractedSymptoms.length > 0 && (
                                    <Card className="glass-card border-0 shadow-wellness">
                                        <CardHeader>
                                            <CardTitle className="text-base">Detected Symptoms</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex flex-wrap gap-2">
                                                {extractedSymptoms.map(symptomId => (
                                                    <Badge key={symptomId} variant="secondary" className="px-3 py-1">
                                                        {SYMPTOMS_DATABASE[symptomId]?.name || symptomId}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Analysis Results */}
                                <div>
                                    <h2 className="text-2xl font-bold mb-4">Analysis Results</h2>
                                    <div className="space-y-4">
                                        {results.map((result, index) => (
                                            <Card
                                                key={index}
                                                className={`glass-card border-0 shadow-wellness transition-wellness hover:shadow-wellness-lg ${getSeverityBg(
                                                    result.severity
                                                )}`}
                                            >
                                                <CardHeader>
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <CardTitle className="text-xl">{result.condition}</CardTitle>
                                                                {index === 0 && result.probability >= 60 && (
                                                                    <Badge className="bg-blue-100 text-blue-700">Most Likely</Badge>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-3 flex-wrap">
                                                                <Badge variant="outline" className={getSeverityColor(result.severity)}>
                                                                    {result.severity.charAt(0).toUpperCase() + result.severity.slice(1)} Severity
                                                                </Badge>
                                                                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                                                    {result.probability}% Confidence
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                        <div>{getSeverityIcon(result.severity)}</div>
                                                    </div>
                                                </CardHeader>

                                                <CardContent className="space-y-4">
                                                    <div className="bg-white/50 p-3 rounded-lg">
                                                        <p className="text-sm font-medium text-muted-foreground">
                                                            💡 {result.explanation}
                                                        </p>
                                                    </div>

                                                    <p className="text-muted-foreground">{result.description}</p>

                                                    <Separator />

                                                    <Collapsible defaultOpen={index === 0}>
                                                        <CollapsibleTrigger className="flex items-center gap-2 font-semibold hover:text-primary transition-colors">
                                                            <CheckCircle className="w-4 h-4 text-primary" />
                                                            Recommendations ({result.recommendations.length})
                                                            <ChevronDown className="w-4 h-4 ml-auto" />
                                                        </CollapsibleTrigger>
                                                        <CollapsibleContent className="mt-3">
                                                            <ul className="space-y-2">
                                                                {result.recommendations.map((rec, recIndex) => (
                                                                    <li key={recIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                                        <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                                                        {rec}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </CollapsibleContent>
                                                    </Collapsible>

                                                    {result.requiresEmergency && (
                                                        <div className="bg-red-100 border border-red-300 p-3 rounded-lg">
                                                            <p className="text-sm font-medium text-red-800">
                                                                ⚠️ This condition may require emergency attention.
                                                            </p>
                                                        </div>
                                                    )}
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* CTA */}
                                <Card className="glass-card border-0 bg-gradient-to-r from-primary/10 to-teal-500/10">
                                    <CardContent className="py-8 text-center">
                                        <h3 className="text-xl font-semibold mb-2">Need Professional Guidance?</h3>
                                        <p className="text-muted-foreground mb-6">
                                            Always consult with a healthcare professional for accurate diagnosis and treatment.
                                        </p>
                                        <div className="flex flex-wrap justify-center gap-4">
                                            <Link to="/consultation">
                                                <Button className="transition-wellness hover:scale-105">
                                                    <Stethoscope className="w-4 h-4 mr-2" />
                                                    Book Consultation
                                                </Button>
                                            </Link>
                                            <Link to="/doctors">
                                                <Button variant="outline" className="transition-wellness hover:scale-105">
                                                    Browse Doctors
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default SymptomChecker;

"use client";

import { usePlannerStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Check, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { ExamType, Subject } from "@/lib/planner/types";

const EXAM_OPTIONS: ExamType[] = [
    "SSC CGL",
    "SSC CHSL",
    "Banking",
    "State PSC",
    "Railways",
    "Police/Defence",
    "Other",
];

const COMMON_SUBJECTS = [
    "Quantitative Aptitude / Maths",
    "Reasoning",
    "English",
    "General Awareness / GS",
    "Current Affairs",
    "Computer Awareness",
    "State-specific GK",
    "Descriptive / Essay",
];

export function Step1Profile() {
    const { profile, updateProfile, setStep } = usePlannerStore();

    const toggleSubject = (subjectName: string) => {
        const exists = profile.subjects.find((s) => s.name === subjectName);
        let newSubjects;
        if (exists) {
            newSubjects = profile.subjects.filter((s) => s.name !== subjectName);
        } else {
            newSubjects = [
                ...profile.subjects,
                { id: subjectName, name: subjectName, level: 3, isPriority: false } as Subject,
            ];
        }
        updateProfile({ subjects: newSubjects });
    };

    const handleNext = () => {
        if (!profile.exam || profile.subjects.length === 0) return;
        setStep(2);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Let's start with your goal 🎯
                </h2>
                <p className="text-slate-500">
                    Which exam are you targeting and when is it?
                </p>
            </div>

            {/* Q1. Exam Selection */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q1. What is your main exam?
                </label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {EXAM_OPTIONS.map((exam) => (
                        <button
                            key={exam}
                            onClick={() => updateProfile({ exam })}
                            className={cn(
                                "flex items-center justify-center rounded-xl border p-4 text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.exam === exam
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {exam}
                        </button>
                    ))}
                </div>
            </div>

            {/* Q2. Exam Date */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q2. When is your expected exam date?
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                    {["Within 3 months", "Within 6 months", "Within 12 months", "Not announced"].map((date) => (
                        <button
                            key={date}
                            onClick={() => updateProfile({ examDate: date })}
                            className={cn(
                                "flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.examDate === date
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {date}
                            {profile.examDate === date && <Check className="h-4 w-4 text-indigo-600" />}
                        </button>
                    ))}
                </div>
            </div>

            {/* Q3. Subjects */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q3. Which sections/subjects does your exam include?
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                    {COMMON_SUBJECTS.map((subject) => {
                        const isSelected = profile.subjects.some((s) => s.name === subject);
                        return (
                            <button
                                key={subject}
                                onClick={() => toggleSubject(subject)}
                                className={cn(
                                    "flex items-center space-x-3 rounded-xl border p-3 text-left text-sm transition-all hover:bg-slate-50",
                                    isSelected
                                        ? "border-indigo-600 bg-indigo-50/50 text-indigo-900"
                                        : "border-slate-200 bg-white text-slate-600"
                                )}
                            >
                                <div
                                    className={cn(
                                        "flex h-5 w-5 items-center justify-center rounded border transition-colors",
                                        isSelected
                                            ? "border-indigo-600 bg-indigo-600 text-white"
                                            : "border-slate-300 bg-white"
                                    )}
                                >
                                    {isSelected && <Check className="h-3 w-3" />}
                                </div>
                                <span>{subject}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="pt-4">
                <Button
                    onClick={handleNext}
                    disabled={!profile.exam || profile.subjects.length === 0}
                    className="w-full"
                    size="lg"
                >
                    Next Step
                </Button>
            </div>
        </div>
    );
}

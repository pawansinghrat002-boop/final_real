"use client";

import { usePlannerStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SubjectLevel } from "@/lib/planner/types";
import { Star } from "lucide-react";

export function Step4Subjects() {
    const { profile, updateProfile, setStep } = usePlannerStore();

    const updateSubjectLevel = (subjectName: string, level: SubjectLevel) => {
        const newSubjects = profile.subjects.map((s) =>
            s.name === subjectName ? { ...s, level } : s
        );
        updateProfile({ subjects: newSubjects });
    };

    const togglePriority = (subjectName: string) => {
        const subject = profile.subjects.find((s) => s.name === subjectName);
        if (!subject) return;

        // Limit to 3 priorities
        const currentPriorities = profile.subjects.filter((s) => s.isPriority).length;
        if (!subject.isPriority && currentPriorities >= 3) return;

        const newSubjects = profile.subjects.map((s) =>
            s.name === subjectName ? { ...s, isPriority: !s.isPriority } : s
        );
        updateProfile({ subjects: newSubjects });
    };

    const handleNext = () => {
        setStep(5);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Strengths & Weaknesses 📊
                </h2>
                <p className="text-slate-500">
                    Be honest! We'll give more time to weak subjects.
                </p>
            </div>

            {/* Q14. Subject Levels */}
            <div className="space-y-6">
                <label className="text-sm font-medium text-slate-700">
                    Q14. Rate your current level (1=Weak, 5=Strong)
                </label>
                <div className="space-y-4">
                    {profile.subjects.map((subject) => (
                        <div key={subject.name} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-sm font-medium text-slate-700 sm:w-1/3">
                                {subject.name}
                            </span>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((level) => (
                                    <button
                                        key={level}
                                        onClick={() => updateSubjectLevel(subject.name, level as SubjectLevel)}
                                        className={cn(
                                            "h-8 w-8 rounded-lg border text-sm font-medium transition-all",
                                            subject.level === level
                                                ? "border-indigo-600 bg-indigo-600 text-white"
                                                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                        )}
                                    >
                                        {level}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Q15. Priorities */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q15. Which subjects are MOST important? (Max 3)
                </label>
                <div className="flex flex-wrap gap-2">
                    {profile.subjects.map((subject) => (
                        <button
                            key={subject.name}
                            onClick={() => togglePriority(subject.name)}
                            className={cn(
                                "flex items-center space-x-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                                subject.isPriority
                                    ? "border-amber-500 bg-amber-50 text-amber-700 ring-1 ring-amber-500"
                                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            )}
                        >
                            <span>{subject.name}</span>
                            {subject.isPriority && <Star className="h-3 w-3 fill-amber-500 text-amber-500" />}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex gap-4 pt-4">
                <Button variant="outline" onClick={() => setStep(3)} className="w-full">
                    Back
                </Button>
                <Button onClick={handleNext} className="w-full">
                    Next Step
                </Button>
            </div>
        </div>
    );
}

"use client";

import { usePlannerStore } from "@/lib/store";
import { generatePlan } from "@/lib/planner/engine";
import { SummaryCard } from "@/components/results/SummaryCard";
import { WeeklyTimetable } from "@/components/results/WeeklyTimetable";
import { MentorAdvice } from "@/components/results/MentorAdvice";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";

export default function ResultsPage() {
    const { profile, reset } = usePlannerStore();
    const router = useRouter();
    const [plan, setPlan] = useState<any>(null);

    useEffect(() => {
        if (!profile.exam) {
            router.push("/planner");
            return;
        }
        const generatedPlan = generatePlan(profile);
        setPlan(generatedPlan);
    }, [profile, router]);

    if (!plan) return null;

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Your Personalized Plan 📅
                        </h1>
                        <p className="text-slate-600">
                            Tailored for {profile.exam} • {profile.jobType} Schedule
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => window.print()}>
                            <Download className="mr-2 h-4 w-4" />
                            Save PDF
                        </Button>
                        <Button variant="ghost" onClick={() => { reset(); router.push("/planner"); }}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Reset
                        </Button>
                    </div>
                </div>

                <SummaryCard plan={plan} />

                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <WeeklyTimetable plan={plan} />
                    </div>
                    <div className="space-y-6">
                        <MentorAdvice plan={plan} />

                        {/* Progress Rule */}
                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                            <h3 className="font-semibold text-slate-900">The Golden Rule 🌟</h3>
                            <p className="mt-2 text-sm text-slate-600">
                                If you miss 1 day: Don't pile it up. Just continue with the next day.
                                Consistency beats intensity.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

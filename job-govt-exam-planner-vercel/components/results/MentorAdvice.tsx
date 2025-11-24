"use client";

import { WeeklyPlan } from "@/lib/planner/engine";
import { Lightbulb, AlertCircle } from "lucide-react";

export function MentorAdvice({ plan }: { plan: WeeklyPlan }) {
    return (
        <div className="space-y-6">
            {/* Mentor Note */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 text-white shadow-lg">
                <div className="flex items-start gap-4">
                    <div className="rounded-full bg-white/20 p-2">
                        <Lightbulb className="h-6 w-6 text-amber-300" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Mentor's Note</h3>
                        <p className="mt-2 text-indigo-100 leading-relaxed">
                            {plan.mentorAdvice}
                        </p>
                    </div>
                </div>
            </div>

            {/* Non-Negotiable */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
                <div className="flex items-center gap-2 text-rose-700 mb-3">
                    <AlertCircle className="h-5 w-5" />
                    <h3 className="font-semibold">Non-Negotiable Minimum</h3>
                </div>
                <p className="text-sm text-rose-900">
                    On bad days when you can't study, just do this for 20 mins:
                </p>
                <ul className="mt-3 space-y-2 text-sm text-rose-800">
                    <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        10 Vocabulary words / Idioms
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        1 Current Affairs page
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        5 Reasoning questions
                    </li>
                </ul>
            </div>
        </div>
    );
}

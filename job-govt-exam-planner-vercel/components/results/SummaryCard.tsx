"use client";

import { WeeklyPlan } from "@/lib/planner/engine";
import { Clock, BookOpen, Brain, PenTool } from "lucide-react";

export function SummaryCard({ plan }: { plan: WeeklyPlan }) {
    return (
        <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-900/5">
            <h3 className="text-lg font-semibold text-slate-900">Weekly Overview</h3>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl bg-indigo-50 p-4">
                    <div className="flex items-center gap-2 text-indigo-600">
                        <Clock className="h-5 w-5" />
                        <span className="text-sm font-medium">Total Time</span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-indigo-900">{plan.summary.totalHours}h</p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-4">
                    <div className="flex items-center gap-2 text-emerald-600">
                        <BookOpen className="h-5 w-5" />
                        <span className="text-sm font-medium">New Learning</span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-emerald-900">{plan.summary.newLearningSplit}%</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4">
                    <div className="flex items-center gap-2 text-amber-600">
                        <Brain className="h-5 w-5" />
                        <span className="text-sm font-medium">Practice</span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-amber-900">{plan.summary.practiceSplit}%</p>
                </div>
                <div className="rounded-xl bg-rose-50 p-4">
                    <div className="flex items-center gap-2 text-rose-600">
                        <PenTool className="h-5 w-5" />
                        <span className="text-sm font-medium">Revision</span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-rose-900">{plan.summary.revisionSplit}%</p>
                </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">
                This plan respects your job, your sleep, and your energy levels. It is designed to be realistic, not perfect.
            </p>
        </div>
    );
}

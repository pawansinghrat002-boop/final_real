"use client";

import { WeeklyPlan, StudyBlock } from "@/lib/planner/engine";
import { cn } from "@/lib/utils";
import { Briefcase, Moon, Coffee } from "lucide-react";

export function WeeklyTimetable({ plan }: { plan: WeeklyPlan }) {
    return (
        <div className="space-y-6">
            {plan.days.map((day) => (
                <div key={day.day} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition-all hover:shadow-md">
                    <div className={cn(
                        "flex items-center justify-between px-6 py-3",
                        day.isWorkDay ? "bg-slate-50" : "bg-indigo-50"
                    )}>
                        <h4 className="font-semibold text-slate-900">{day.day}</h4>
                        <span className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium",
                            day.isWorkDay ? "bg-slate-200 text-slate-600" : "bg-indigo-200 text-indigo-700"
                        )}>
                            {day.isWorkDay ? "Work Day" : "Off Day"}
                        </span>
                    </div>

                    <div className="p-6 space-y-4">
                        {/* Work Block (Placeholder) */}
                        {day.isWorkDay && (
                            <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 opacity-70">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                                    <Briefcase className="h-5 w-5 text-slate-500" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-700">Job / Work</p>
                                    <p className="text-xs text-slate-500">Focus on work, don't stress about study.</p>
                                </div>
                            </div>
                        )}

                        {/* Study Blocks */}
                        {day.blocks.length > 0 ? (
                            day.blocks.map((block, index) => (
                                <div key={index} className="flex items-center gap-4 rounded-xl border border-indigo-100 bg-white p-4 shadow-sm">
                                    <div className={cn(
                                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                                        getBlockColor(block.type)
                                    )}>
                                        <span className="text-xs font-bold">{block.duration}m</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-medium text-slate-900">{block.subject}</p>
                                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                                                {block.type}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-600">{block.notes}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                                    <Coffee className="h-5 w-5 text-slate-500" />
                                </div>
                                <p className="text-sm text-slate-600">Rest day or light revision only.</p>
                            </div>
                        )}

                        {/* Sleep Block */}
                        <div className="flex items-center gap-2 text-xs text-slate-400 pl-2">
                            <Moon className="h-3 w-3" />
                            <span>Don't forget to sleep well!</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function getBlockColor(type: StudyBlock["type"]) {
    switch (type) {
        case "New Concepts": return "bg-emerald-100 text-emerald-700";
        case "Practice": return "bg-amber-100 text-amber-700";
        case "Revision": return "bg-rose-100 text-rose-700";
        case "Mock Test": return "bg-purple-100 text-purple-700";
        case "Analysis": return "bg-blue-100 text-blue-700";
        default: return "bg-slate-100 text-slate-700";
    }
}

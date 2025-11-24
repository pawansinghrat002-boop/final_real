"use client";

import { usePlannerStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { JobType } from "@/lib/planner/types";

const JOB_TYPES: JobType[] = [
    "Fixed Day",
    "Fixed Night",
    "Rotational",
    "Part-time",
    "Other",
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function Step2Job() {
    const { profile, updateProfile, setStep } = usePlannerStore();

    const toggleDay = (day: string) => {
        const exists = profile.workDays.includes(day);
        let newDays;
        if (exists) {
            newDays = profile.workDays.filter((d) => d !== day);
        } else {
            newDays = [...profile.workDays, day];
        }
        updateProfile({ workDays: newDays });
    };

    const handleNext = () => {
        if (!profile.jobType || profile.workDays.length === 0) return;
        setStep(3);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Tell us about your job 💼
                </h2>
                <p className="text-slate-500">
                    We need to know your schedule to find study slots.
                </p>
            </div>

            {/* Q4. Job Type */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q4. What type of job schedule do you have?
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                    {JOB_TYPES.map((type) => (
                        <button
                            key={type}
                            onClick={() => updateProfile({ jobType: type })}
                            className={cn(
                                "flex items-center justify-center rounded-xl border p-4 text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.jobType === type
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Q5. Working Days */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q5. On which days do you usually work?
                </label>
                <div className="flex flex-wrap gap-2">
                    {DAYS.map((day) => {
                        const isSelected = profile.workDays.includes(day);
                        return (
                            <button
                                key={day}
                                onClick={() => toggleDay(day)}
                                className={cn(
                                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                                    isSelected
                                        ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                )}
                            >
                                {day.slice(0, 3)}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Q6. Working Hours */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q6. Typical working hours?
                </label>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <span className="text-xs text-slate-500">Start Time</span>
                        <Input
                            type="time"
                            value={profile.workHours.start}
                            onChange={(e) =>
                                updateProfile({
                                    workHours: { ...profile.workHours, start: e.target.value },
                                })
                            }
                        />
                    </div>
                    <div className="space-y-2">
                        <span className="text-xs text-slate-500">End Time</span>
                        <Input
                            type="time"
                            value={profile.workHours.end}
                            onChange={(e) =>
                                updateProfile({
                                    workHours: { ...profile.workHours, end: e.target.value },
                                })
                            }
                        />
                    </div>
                </div>
            </div>

            {/* Q7. Commute Time */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q7. Daily commute time (one way)?
                </label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[15, 30, 45, 60, 90, 120].map((mins) => (
                        <button
                            key={mins}
                            onClick={() => updateProfile({ commuteTime: mins })}
                            className={cn(
                                "rounded-xl border p-3 text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.commuteTime === mins
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {mins}m
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex gap-4 pt-4">
                <Button variant="outline" onClick={() => setStep(1)} className="w-full">
                    Back
                </Button>
                <Button onClick={handleNext} className="w-full">
                    Next Step
                </Button>
            </div>
        </div>
    );
}

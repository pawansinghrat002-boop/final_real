"use client";

import { usePlannerStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EnergyLevel } from "@/lib/planner/types";
import { Sun, Moon, Sunrise, Sunset, Battery } from "lucide-react";

const ENERGY_LEVELS: { label: EnergyLevel; icon: any; time: string }[] = [
    { label: "Early Morning", icon: Sunrise, time: "4am - 8am" },
    { label: "Late Morning", icon: Sun, time: "8am - 11am" },
    { label: "Afternoon", icon: Sun, time: "12pm - 4pm" },
    { label: "Evening", icon: Sunset, time: "5pm - 9pm" },
    { label: "Late Night", icon: Moon, time: "10pm - 1am" },
];

export function Step3Energy() {
    const { profile, updateProfile, setStep } = usePlannerStore();

    const handleNext = () => {
        if (!profile.peakEnergy) return;
        setStep(4);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Your Energy & Lifestyle ⚡
                </h2>
                <p className="text-slate-500">
                    Let's find the best time for your difficult subjects.
                </p>
            </div>

            {/* Q9. Peak Energy */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q9. When do you feel most fresh/alert?
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                    {ENERGY_LEVELS.map(({ label, icon: Icon, time }) => (
                        <button
                            key={label}
                            onClick={() => updateProfile({ peakEnergy: label })}
                            className={cn(
                                "flex items-center space-x-4 rounded-xl border p-4 text-left transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.peakEnergy === label
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            <div className={cn(
                                "flex h-10 w-10 items-center justify-center rounded-full",
                                profile.peakEnergy === label ? "bg-indigo-200 text-indigo-700" : "bg-slate-100 text-slate-500"
                            )}>
                                <Icon className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-medium">{label}</div>
                                <div className="text-xs opacity-70">{time}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Q10. Sleep */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q10. How many hours of sleep do you need?
                </label>
                <div className="flex flex-wrap gap-2">
                    {[5, 6, 7, 8, 9].map((hours) => (
                        <button
                            key={hours}
                            onClick={() => updateProfile({ sleepHours: hours })}
                            className={cn(
                                "h-12 w-12 rounded-full border text-sm font-medium transition-all",
                                profile.sleepHours === hours
                                    ? "border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            )}
                        >
                            {hours}h
                        </button>
                    ))}
                </div>
            </div>

            {/* Q12. Study Hours (Work Day) */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q12. Realistic study hours on a WORK day?
                </label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[1, 2, 3, 4].map((hours) => (
                        <button
                            key={hours}
                            onClick={() => updateProfile({ studyHoursWorkDay: hours })}
                            className={cn(
                                "rounded-xl border p-3 text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.studyHoursWorkDay === hours
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {hours} - {hours + 1} hrs
                        </button>
                    ))}
                </div>
            </div>

            {/* Q13. Study Hours (Off Day) */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q13. Realistic study hours on an OFF day?
                </label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[3, 5, 7, 9].map((hours) => (
                        <button
                            key={hours}
                            onClick={() => updateProfile({ studyHoursOffDay: hours })}
                            className={cn(
                                "rounded-xl border p-3 text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.studyHoursOffDay === hours
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {hours}+ hrs
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex gap-4 pt-4">
                <Button variant="outline" onClick={() => setStep(2)} className="w-full">
                    Back
                </Button>
                <Button onClick={handleNext} className="w-full">
                    Next Step
                </Button>
            </div>
        </div>
    );
}

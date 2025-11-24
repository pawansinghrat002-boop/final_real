"use client";

import { usePlannerStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Step5Style() {
    const { profile, updateProfile } = usePlannerStore();
    const router = useRouter();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleFinish = async () => {
        if (!profile.mainProblem) return;
        setIsGenerating(true);

        // Simulate generation delay for effect
        await new Promise(resolve => setTimeout(resolve, 1500));

        router.push("/results");
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Final Touches 🎨
                </h2>
                <p className="text-slate-500">
                    How do you prefer to study?
                </p>
            </div>

            {/* Q17. Study Style */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q17. Which study style fits you better?
                </label>
                <div className="grid gap-3">
                    {[
                        { label: "Small daily sessions (Consistent)", value: "Small Sessions" },
                        { label: "Few big study blocks (Weekend warrior)", value: "Big Blocks" },
                        { label: "Mix of both", value: "Mix" },
                    ].map((option) => (
                        <button
                            key={option.value}
                            onClick={() => updateProfile({ studyStyle: option.value as any })}
                            className={cn(
                                "flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.studyStyle === option.value
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Q18. Mock Frequency */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q18. How often can you take mock tests?
                </label>
                <div className="flex flex-wrap gap-2">
                    {["Weekly", "Bi-weekly", "Monthly", "Not ready yet"].map((freq) => (
                        <button
                            key={freq}
                            onClick={() => updateProfile({ mockFrequency: freq as any })}
                            className={cn(
                                "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                                profile.mockFrequency === freq
                                    ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            )}
                        >
                            {freq}
                        </button>
                    ))}
                </div>
            </div>

            {/* Q19. Main Problem */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q19. What is your biggest problem right now?
                </label>
                <div className="grid gap-3">
                    {[
                        "No fixed routine, I keep delaying",
                        "I am always tired after work",
                        "I don’t know what to study when I sit",
                        "I can’t manage revision + new topics",
                        "I keep starting and stopping",
                    ].map((prob) => (
                        <button
                            key={prob}
                            onClick={() => updateProfile({ mainProblem: prob })}
                            className={cn(
                                "rounded-xl border p-3 text-left text-sm transition-all hover:border-indigo-200 hover:bg-indigo-50",
                                profile.mainProblem === prob
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                                    : "border-slate-200 bg-white text-slate-600"
                            )}
                        >
                            {prob}
                        </button>
                    ))}
                </div>
            </div>

            {/* Q20. Custom Notes */}
            <div className="space-y-4">
                <label className="text-sm font-medium text-slate-700">
                    Q20. Anything else? (Optional)
                </label>
                <Input
                    placeholder="Family responsibilities, health, etc."
                    value={profile.customNotes}
                    onChange={(e) => updateProfile({ customNotes: e.target.value })}
                />
            </div>

            <div className="pt-4">
                <Button
                    onClick={handleFinish}
                    disabled={!profile.mainProblem || isGenerating}
                    className="w-full"
                    size="lg"
                    isLoading={isGenerating}
                >
                    {isGenerating ? "Generating Plan..." : "Generate My Plan 🚀"}
                </Button>
            </div>
        </div>
    );
}

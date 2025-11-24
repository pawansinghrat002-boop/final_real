"use client";

import { usePlannerStore } from "@/lib/store";
import { Step1Profile } from "@/components/questionnaire/Step1Profile";
import { Step2Job } from "@/components/questionnaire/Step2Job";
import { Step3Energy } from "@/components/questionnaire/Step3Energy";
import { Step4Subjects } from "@/components/questionnaire/Step4Subjects";
import { Step5Style } from "@/components/questionnaire/Step5Style";
import { ProgressBar } from "@/components/ui/progress-bar";
import { motion, AnimatePresence } from "framer-motion";

export default function PlannerPage() {
    const { step } = usePlannerStore();
    const totalSteps = 5;

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Build Your Study Plan
                    </h1>
                    <p className="mt-2 text-lg text-slate-600">
                        Let's customize a schedule that fits your life.
                    </p>
                </div>

                {/* Progress */}
                <div className="mb-8">
                    <div className="mb-2 flex justify-between text-sm font-medium text-slate-600">
                        <span>Step {step} of {totalSteps}</span>
                        <span>{Math.round((step / totalSteps) * 100)}%</span>
                    </div>
                    <ProgressBar value={(step / totalSteps) * 100} />
                </div>

                {/* Card */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-900/5">
                    <div className="p-6 sm:p-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {step === 1 && <Step1Profile />}
                                {step === 2 && <Step2Job />}
                                {step === 3 && <Step3Energy />}
                                {step === 4 && <Step4Subjects />}
                                {step === 5 && <Step5Style />}

                                {step > 5 && (
                                    <div className="text-center py-10">
                                        <p className="text-slate-500">Generating plan...</p>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}

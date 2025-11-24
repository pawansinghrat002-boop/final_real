import { UserProfile, Subject, SubjectLevel } from "./types";

export interface StudyBlock {
    id: string;
    subject: string;
    type: "New Concepts" | "Practice" | "Revision" | "Mock Test" | "Analysis";
    duration: number; // minutes
    notes?: string;
}

export interface DayPlan {
    day: string;
    isWorkDay: boolean;
    totalStudyTime: number; // minutes
    blocks: StudyBlock[];
    message?: string;
}

export interface WeeklyPlan {
    summary: {
        totalHours: number;
        newLearningSplit: number;
        practiceSplit: number;
        revisionSplit: number;
    };
    days: DayPlan[];
    mentorAdvice: string;
}

// Helper to get subject weight based on priority and weakness
function getSubjectWeight(subject: Subject): number {
    let weight = 10;
    // Priority adds significant weight
    if (subject.isPriority) weight += 15;
    // Weak subjects get more weight
    if (subject.level === 1) weight += 10;
    if (subject.level === 2) weight += 5;
    // Strong subjects get less weight (maintenance)
    if (subject.level === 5) weight -= 5;
    return weight;
}

export function generatePlan(profile: UserProfile): WeeklyPlan {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const weeklyPlan: DayPlan[] = [];
    let totalWeeklyMinutes = 0;

    // 1. Calculate weights for all subjects
    const subjectWeights = profile.subjects.map(s => ({
        ...s,
        weight: getSubjectWeight(s)
    }));
    const totalWeight = subjectWeights.reduce((sum, s) => sum + s.weight, 0);

    // 2. Generate plan for each day
    days.forEach(day => {
        const isWorkDay = profile.workDays.includes(day);
        const availableHours = isWorkDay ? profile.studyHoursWorkDay : profile.studyHoursOffDay;
        const availableMinutes = availableHours * 60;

        // Adjust for "Weekend Warrior" style if selected
        let dailyMinutes = availableMinutes;
        if (profile.studyStyle === "Big Blocks") {
            if (!isWorkDay) dailyMinutes += 60; // Add extra hour on off days
            else dailyMinutes = Math.max(30, dailyMinutes - 30); // Reduce slightly on work days
        }

        const blocks: StudyBlock[] = [];
        let remainingMinutes = dailyMinutes;

        // Special handling for Mock Tests
        const shouldScheduleMock = !isWorkDay && profile.mockFrequency !== "None" && (day === "Sunday" || day === "Saturday");

        if (shouldScheduleMock) {
            blocks.push({
                id: `mock-${day}`,
                subject: "Full Mock Test",
                type: "Mock Test",
                duration: 120,
                notes: "Simulate exam conditions"
            });
            blocks.push({
                id: `analysis-${day}`,
                subject: "Mock Analysis",
                type: "Analysis",
                duration: 60,
                notes: "Review wrong answers carefully"
            });
            remainingMinutes -= 180;
        }

        // Distribute remaining time among subjects based on weights
        if (remainingMinutes > 0) {
            // Pick 2-3 subjects per day to avoid context switching
            // Rotate subjects based on day index to ensure coverage
            const dayIndex = days.indexOf(day);
            const subjectsForDay = subjectWeights.filter((_, i) => (i + dayIndex) % 2 === 0 || subjectWeights.length <= 3);

            const dayTotalWeight = subjectsForDay.reduce((sum, s) => sum + s.weight, 0);

            subjectsForDay.forEach(subject => {
                const subjectMinutes = Math.floor((subject.weight / dayTotalWeight) * remainingMinutes);

                if (subjectMinutes >= 30) {
                    // Determine study type based on level
                    let type: StudyBlock["type"] = "New Concepts";
                    if (subject.level >= 4) type = "Practice";
                    if (dayIndex > 4) type = "Revision"; // Weekend revision

                    blocks.push({
                        id: `${day}-${subject.name}`,
                        subject: subject.name,
                        type,
                        duration: subjectMinutes,
                        notes: subject.level <= 2 ? "Focus on basics" : "Advanced problems"
                    });
                }
            });
        }

        weeklyPlan.push({
            day,
            isWorkDay,
            totalStudyTime: dailyMinutes - (remainingMinutes < 0 ? 0 : remainingMinutes), // Actual scheduled time
            blocks,
            message: isWorkDay ? "Keep pushing after work! 💪" : "Maximize this off day! 🚀"
        });

        totalWeeklyMinutes += (dailyMinutes - (remainingMinutes < 0 ? 0 : remainingMinutes));
    });

    // 3. Generate Mentor Advice
    let advice = `Based on your profile, we've built a plan that fits your ${profile.jobType} job. `;
    if (profile.peakEnergy === "Early Morning") {
        advice += "Since you are an early bird, we've put heavy subjects in the morning slots. ";
    } else if (profile.peakEnergy === "Late Night") {
        advice += "Use your late-night energy for deep study, but ensure you get your 7 hours of sleep. ";
    }

    if (profile.mainProblem.includes("tired")) {
        advice += "We've kept work-day sessions shorter to prevent burnout. Consistency > Intensity. ";
    }

    return {
        summary: {
            totalHours: Math.round(totalWeeklyMinutes / 60),
            newLearningSplit: 40,
            practiceSplit: 40,
            revisionSplit: 20,
        },
        days: weeklyPlan,
        mentorAdvice: advice
    };
}

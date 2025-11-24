export type ExamType = "SSC CGL" | "SSC CHSL" | "Banking" | "State PSC" | "Railways" | "Police/Defence" | "Other";

export type JobType = "Fixed Day" | "Fixed Night" | "Rotational" | "Part-time" | "Other";

export type EnergyLevel = "Early Morning" | "Late Morning" | "Afternoon" | "Evening" | "Late Night";

export type SubjectLevel = 1 | 2 | 3 | 4 | 5;

export interface Subject {
    id: string;
    name: string;
    level: SubjectLevel;
    isPriority: boolean;
}

export interface UserProfile {
    // Step 1
    exam: ExamType;
    examDate: string; // ISO date or relative string
    subjects: Subject[];

    // Step 2
    jobType: JobType;
    workDays: string[]; // Mon, Tue, etc.
    workHours: {
        start: string; // HH:MM
        end: string;   // HH:MM
    };
    commuteTime: number; // minutes
    breakTime: "Short" | "Long" | "Both" | "None";

    // Step 3
    peakEnergy: EnergyLevel;
    sleepHours: number;
    studyDays: number; // days per week
    studyHoursWorkDay: number;
    studyHoursOffDay: number;

    // Step 5
    studyStyle: "Small Sessions" | "Big Blocks" | "Mix";
    mockFrequency: "Weekly" | "Bi-weekly" | "Monthly" | "None";
    mainProblem: string;
    customNotes: string;
}

export const INITIAL_PROFILE: UserProfile = {
    exam: "SSC CGL",
    examDate: "",
    subjects: [],
    jobType: "Fixed Day",
    workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    workHours: { start: "09:00", end: "18:00" },
    commuteTime: 30,
    breakTime: "Short",
    peakEnergy: "Early Morning",
    sleepHours: 7,
    studyDays: 6,
    studyHoursWorkDay: 2,
    studyHoursOffDay: 5,
    studyStyle: "Mix",
    mockFrequency: "Weekly",
    mainProblem: "",
    customNotes: "",
};

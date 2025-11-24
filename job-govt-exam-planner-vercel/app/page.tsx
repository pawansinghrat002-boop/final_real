import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Clock, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-slate-900 px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497294815431-9365093b7331?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>

        <div className="relative z-10 max-w-4xl space-y-8 animate-fade-in">
          <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-300 backdrop-blur-sm">
            <span className="mr-2 flex h-2 w-2 rounded-full bg-indigo-400"></span>
            For Working Professionals
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Crack Your Dream Exam <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Without Quitting Your Job
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-slate-300 sm:text-xl">
            Get a personalized study plan that respects your 9-to-5, your energy levels, and your sanity.
            No unrealistic 14-hour schedules. Just smart planning.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/planner">
              <Button size="lg" className="h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/25 shadow-xl">
                Create My Study Plan <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <p className="text-sm text-slate-400">No login required • Free for now</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Time-Smart</h3>
              <p className="mt-4 text-slate-600">
                We calculate your actual free time after work, commute, and sleep. No fake promises.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Subject Focus</h3>
              <p className="mt-4 text-slate-600">
                We prioritize your weak areas and high-weightage subjects automatically.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Energy Aligned</h3>
              <p className="mt-4 text-slate-600">
                Heavy topics when you're fresh. Light revision when you're tired.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

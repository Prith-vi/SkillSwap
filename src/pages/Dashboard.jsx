
import { Link } from "react-router-dom";

import {
  BookOpen,
  GraduationCap,
  ArrowLeftRight,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: "Skills offered",
      value: user?.skillsOffered?.length ?? 0,
      icon: BookOpen,
    },
    {
      label: "Skills wanted",
      value: user?.skillsWanted?.length ?? 0,
      icon: GraduationCap,
    },
    {
      label: "Skill matches",
      value: "—",
      icon: ArrowLeftRight,
    },
    {
      label: "Upcoming sessions",
      value: "—",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-8">

      <div>
        <p className="text-sm font-medium text-primary-dark tracking-widest">
          YOUR LEARNING SPACE
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight
                       sm:text-4xl">
          Welcome, <span className="text-white font-light">{user?.name?.split(" ")[0]} !</span>
        </h1>

        <p className="mt-2 font-medium tracking-wider ">
          Ready to learn something new today?
        </p>
      </div>

      <section className="relative overflow-hidden rounded-3xl
                          bg-blue-950 p-8 text-white lg:p-10">

        <Sparkles
          size={150}
          className="absolute -bottom-8 -right-8
                     text-indigo-400 opacity-40"
        />

        <div className="relative max-w-lg">
          <h2 className="text-3xl font-bold">
            Your next skill starts with a connection.
          </h2>

          <p className="mt-4 text-indigo-100">
            Complete your profile and add the skills
            you can teach and want to learn.
          </p>

          <Link
            to="/profile"
            className="mt-6 inline-flex items-center gap-2
                       rounded-xl bg-white px-5 py-3
                       text-sm font-semibold text-indigo-950 hover:bg-indigo-400 hover:text-white"
          >
            Complete your profile
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <article
            key={label}
            className="rounded-t-lg border border-slate-200
                       bg-blue-950 p-6"
          >
            <div className="mb-4 inline-flex 
                            bg-indigo-50 p-3 text-black">
              <Icon size={22} />
            </div>

            <p className="text-3xl font-bold">{value}</p>
            <p className="mt-2 text-sm text-white font-medium tracking-widest">{label}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200
                          bg-white p-8">

        <h2 className="text-xl font-bold">
          Recommended matches
        </h2>

        <div className="flex flex-col items-center
                        justify-center py-12 text-center">

          <ArrowLeftRight size={40} className="text-slate-300" />

          <h3 className="mt-4 font-semibold">
            Your matching space is getting ready
          </h3>

          <p className="mt-2 max-w-sm text-sm text-muted">
            Skill recommendations will appear here once
            the matching feature is available.
          </p>
        </div>
      </section>
    </div>
  );
}

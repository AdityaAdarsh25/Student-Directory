"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useMe } from "@/lib/useMe"; // adjust import path to match your folder structure
import Avatar from "@/components/ui/Avatar";
import Button, { buttonStyles } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const LOGIN_ROUTE = "/login";
const DASHBOARD_ROUTE = "/dashboard";

const highlights = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    description:
      "NAAC-accredited undergraduate and postgraduate programs built around industry-aligned curricula and hands-on labs.",
  },
  {
    icon: Building2,
    title: "Modern Campus & Labs",
    description:
      "Smart classrooms, high-speed research centers, digital library access, and dedicated innovation incubators.",
  },
  {
    icon: Users,
    title: "Placements & Mentorship",
    description:
      "Dedicated Career Development Cell connecting students with leading technology companies and research fellowships.",
  },
];

const notices = [
  {
    date: "DEC 2026",
    tag: "Admissions",
    title: "Even Semester Registration & Course Enrollment Open",
  },
  {
    date: "JAN 2027",
    tag: "Placements",
    title: "Campus Recruitment Drive — Pre-Placement Talks Schedule",
  },
  {
    date: "FEB 2027",
    tag: "Campus Life",
    title: "Annual Technical Symposium & Inter-College Hackathon",
  },
];

export default function CollegeHomePage() {
  const router = useRouter();
  const { me, loading } = useMe();

  const handleDashboardClick = () => {
    if (loading) return;
    router.push(me ? DASHBOARD_ROUTE : LOGIN_ROUTE);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* College Logo & Name */}
          <Link href="/" className="flex items-center gap-3">
            <img src="/images/college.jpg" alt="College Logo" className="size-11 rounded-xl object-contain" />
            <div>
              <span className="block font-heading text-lg font-bold leading-tight tracking-tight text-ink">
                CrestWood College
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
            <a href="#about" className="transition hover:text-primary">
              About
            </a>
            <a href="#academics" className="transition hover:text-primary">
              Academics
            </a>
            <a href="#notices" className="transition hover:text-primary">
              Notices
            </a>
          </nav>

          {/* Auth / Dashboard Action */}
          <div className="flex items-center gap-3">
            {!loading && me && (
              <div className="hidden items-center gap-2.5 sm:flex">
                <Avatar
                  name={me.student_name}
                  filename={me.profile_picture}
                  size="sm"
                />
                <span className="text-sm font-medium text-ink">
                  {me.student_name.split(" ")[0]}
                </span>
              </div>
            )}

            <Button
              variant="primary"
              size="md"
              loading={loading}
              onClick={handleDashboardClick}
            >
              <LayoutDashboard className="size-4" />
              Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Campus Photo */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary">
              <ShieldCheck className="size-4" />
              Official Student & Academic Portal
            </div>
            
            <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Shaping Future Engineers & Innovators.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Access your courses, attendance, academic records, campus announcements,
              and student services from one unified portal.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                loading={loading}
                onClick={handleDashboardClick}
              >
                {me ? "Go to Student Dashboard" : "Access Student Dashboard"}
                <ArrowRight className="size-4" />
              </Button>

              {!loading && !me && (
                <Link
                  href={LOGIN_ROUTE}
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  Student Login
                </Link>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <p className="font-heading text-2xl font-bold text-primary">25+</p>
                <p className="text-xs text-muted">Years of Legacy</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-primary">6,000+</p>
                <p className="text-xs text-muted">Active Students</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-primary">92%</p>
                <p className="text-xs text-muted">Placement Record</p>
              </div>
            </div>
          </div>

          {/* Campus Photo Frame */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-line bg-canvas shadow-xl">
              <img
                src="/images/campus.jpg"
                alt="College Campus"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-line bg-surface px-5 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-ink">Main Academic Block</p>
                  <p className="text-xs text-muted">Park Road,New Delhi </p>
                </div>
                <span className="rounded-lg bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
                  2026–27 Session
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section id="academics" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            Why Choose Our Campus
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Designed to bridge foundational engineering theory with real-world software and research experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} interactive className="p-6">
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Campus Notices & Portal Quick-Check */}
      <section id="notices" className="border-t border-line bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2">
              <CalendarDays className="size-5 text-primary" />
              <h2 className="font-heading text-2xl font-bold text-ink">
                Latest Campus Notices
              </h2>
            </div>

            <div className="space-y-3">
              {notices.map((notice) => (
                <Card key={notice.title} className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <span className="inline-block rounded-md bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary">
                      {notice.tag}
                    </span>
                    <p className="mt-1.5 text-sm font-medium text-ink">
                      {notice.title}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-muted">
                    {notice.date}
                  </span>
                </Card>
              ))}
            </div>
          </div>

          <div id="about" className="lg:col-span-5">
            <Card className="flex h-full flex-col justify-between bg-canvas p-6">
              <div>
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary text-white">
                  <BookOpen className="size-5" />
                </div>
                <h3 className="font-heading text-xl font-bold text-ink">
                  Student Portal Access
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Sign in with your institute credentials to view your personalized dashboard,
                  registered courses, and profile details.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-line">
                <Button
                  variant="primary"
                  className="w-full"
                  loading={loading}
                  onClick={handleDashboardClick}
                >
                  {me ? `Continue as ${me.student_name}` : "Sign In to Dashboard"}
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-canvas py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} CrestWood College. All rights reserved.</p>
          <p>Student ERP & Academic Portal</p>
        </div>
      </footer>
    </div>
  );
}
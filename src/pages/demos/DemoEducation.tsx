import { BookOpen, Calendar, Check, GraduationCap, Menu, Users, X } from 'lucide-react';
import { useState } from 'react';
import { DEMO_IMAGES } from '../../assets/demoImages';
import { DemoShell } from '../../components/DemoShell';

const COURSES = [
  { id: 'c1', title: 'B.Des in Interaction & Digital Systems', stream: 'Design', duration: '4 Years', intake: 'August 2027' },
  { id: 'c2', title: 'B.Sc in Applied Computer Science', stream: 'Technology', duration: '3 Years', intake: 'August 2027' },
  { id: 'c3', title: 'Executive Certificate in Product Strategy', stream: 'Management', duration: '16 Weeks', intake: 'Quarterly' },
  { id: 'c4', title: 'Visual Communication & Editorial Media', stream: 'Design', duration: '3 Years', intake: 'August 2027' },
];

const EVENTS = [
  { id: 'e1', title: 'Open Studio & Portfolio Review Day', date: 'January 18, 2027', mode: 'On Campus' },
  { id: 'e2', title: 'Admissions Information Session', date: 'February 04, 2027', mode: 'Live Online' },
];

export default function DemoEducation() {
  const [streamFilter, setStreamFilter] = useState<'All' | 'Design' | 'Technology' | 'Management'>('All');
  const [rsvps, setRsvps] = useState<string[]>([]);
  const [studentName, setStudentName] = useState('');
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visibleCourses = COURSES.filter((c) => streamFilter === 'All' || c.stream === streamFilter);

  const toggleRsvp = (id: string) => {
    setRsvps((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <DemoShell brandName="Horizon Academy" businessCategoryValue="Education & Academy">
      <div
        className="min-h-screen bg-[#FAFAF9] text-[#18181B] overflow-x-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="bg-[#2563EB] text-white px-4 py-2 text-center text-[11px] sm:text-xs">
          Interactive Demo Website · Course applications and campus event RSVPs are simulations.
        </div>

        {/* Academic Navbar */}
        <header className="sticky top-0 z-30 bg-[#FAFAF9]/95 backdrop-blur-md border-b border-zinc-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-[#2563EB]" />
              <span>Horizon Academy</span>
            </a>
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
              <a href="#courses" className="hover:text-[#2563EB]">Programmes</a>
              <a href="#admissions" className="hover:text-[#2563EB]">Admissions</a>
              <a href="#faculty" className="hover:text-[#2563EB]">Faculty</a>
              <a href="#events" className="hover:text-[#2563EB]">Events</a>
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#apply"
                className="rounded-lg bg-[#18181B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap"
              >
                Prospectus
              </a>
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                aria-label="Toggle academy menu"
                className="md:hidden h-9 w-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <nav className="md:hidden border-t border-zinc-200 bg-white px-4 py-3 flex flex-col gap-2 text-sm font-medium text-zinc-700">
              <a href="#courses" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-zinc-100">Programmes</a>
              <a href="#admissions" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-zinc-100">Admissions</a>
              <a href="#faculty" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-zinc-100">Faculty</a>
              <a href="#events" onClick={() => setMobileNavOpen(false)} className="py-2">Events</a>
            </nav>
          )}
        </header>

        {/* Campus Hero */}
        <section id="top" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border-b border-zinc-200">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Admissions Open · 2027 Cohort
            </span>
            <h1
              className="text-3xl sm:text-5xl font-bold leading-[1.06]"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Where Studio Practice Meets Applied Technology.
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-lg">
              Project-led undergraduate and certificate programmes built around multidisciplinary studios, mentorship, and real-world problem solving.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#courses"
                className="rounded-lg bg-[#2563EB] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
              >
                Explore Programmes
              </a>
              <a
                href="#events"
                className="rounded-lg border border-zinc-300 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#18181B] whitespace-nowrap"
              >
                Campus Open Days
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-md">
              <img
                src={DEMO_IMAGES.education}
                alt="Horizon Academy sunlit timber campus studio"
                referrerPolicy="no-referrer"
                className="w-full h-[250px] sm:h-[350px] md:h-[420px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Course Catalogue */}
        <section id="courses" className="py-12 sm:py-16 border-b border-zinc-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                  Course Catalogue
                </h2>
                <p className="text-sm text-zinc-600 mt-1">Filter programmes by discipline.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All', 'Design', 'Technology', 'Management'] as const).map((stream) => (
                  <button
                    key={stream}
                    type="button"
                    onClick={() => setStreamFilter(stream)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      streamFilter === stream ? 'bg-[#2563EB] text-white' : 'bg-zinc-200/70 text-zinc-700'
                    }`}
                  >
                    {stream}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleCourses.map((course) => (
                <div key={course.id} className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                    <span>{course.stream}</span>
                    <span className="font-mono-tabular text-zinc-500">{course.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-100 text-xs text-zinc-600">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-[#EA580C]" />
                      Next Intake: {course.intake}
                    </span>
                    <a href="#apply" className="font-semibold text-[#2563EB] hover:underline">
                      Enquire →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admissions, Faculty & Events */}
        <section id="admissions" className="py-12 sm:py-16 border-b border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div id="faculty" className="space-y-5">
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                Admissions & Faculty Mentors
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Applications are evaluated on curiosity, portfolio or problem-solving tasks, and a short faculty conversation. Merit scholarships are available across all cohorts.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Prof. Nandini Kulkarni', focus: 'Chair, Interaction Design' },
                  { name: 'Dr. Siddharth Rao', focus: 'Lead, Applied Computing' },
                ].map((prof) => (
                  <div key={prof.name} className="rounded-xl border border-zinc-200 p-4 space-y-1">
                    <div className="flex items-center gap-2 text-[#2563EB]">
                      <Users className="h-4 w-4" />
                      <span className="text-xs font-semibold">Concept Faculty</span>
                    </div>
                    <div className="font-bold text-sm">{prof.name}</div>
                    <div className="text-xs text-zinc-500">{prof.focus}</div>
                  </div>
                ))}
              </div>
            </div>

            <div id="events" className="space-y-5">
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                Upcoming Campus Events
              </h2>
              <div className="space-y-3">
                {EVENTS.map((ev) => {
                  const joined = rsvps.includes(ev.id);
                  return (
                    <div key={ev.id} className="rounded-xl border border-zinc-200 p-4 sm:p-5 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm">{ev.title}</div>
                        <div className="text-xs text-zinc-500 flex items-center gap-2 mt-1">
                          <Calendar className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
                          <span>{ev.date} · {ev.mode}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleRsvp(ev.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                          joined
                            ? 'bg-emerald-600 text-white'
                            : 'border border-zinc-300 hover:border-[#2563EB]'
                        }`}
                      >
                        {joined ? 'RSVP Saved' : 'RSVP'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Student Enquiry Form */}
        <section id="apply" className="mx-auto max-w-2xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Student Admissions Enquiry
            </h2>
            <p className="text-sm text-zinc-600">
              Receive the simulated prospectus and programme schedule.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!studentName.trim()) return;
              setEnquirySubmitted(true);
            }}
            className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-8 space-y-4"
          >
            <input
              type="text"
              required
              placeholder="Student Full Name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-[#2563EB] py-3 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Request Prospectus (Demo)
            </button>
            {enquirySubmitted && (
              <div className="flex items-center gap-2 text-xs text-[#2563EB] font-medium">
                <Check className="h-4 w-4" />
                <span>Simulation complete: Prospectus request logged for {studentName}.</span>
              </div>
            )}
          </form>
        </section>

        <footer className="border-t border-zinc-200 py-8 px-4 sm:px-6 mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 text-center">
          <span>Horizon Academy · Concept Educational Institution</span>
          <span>Live Demo built by TheWeb</span>
        </footer>
      </div>
    </DemoShell>
  );
}

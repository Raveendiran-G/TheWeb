import { Calendar, CheckCircle2, Clock, HeartPulse, Menu, Phone, Stethoscope, X } from 'lucide-react';
import { useState } from 'react';
import { DEMO_IMAGES } from '../../assets/demoImages';
import { DemoShell } from '../../components/DemoShell';

const DEPARTMENTS = ['All', 'General Medicine', 'Cardiology', 'Pediatrics', 'Dermatology'] as const;

const DOCTORS = [
  { id: 'd1', name: 'Dr. Meera Nair', dept: 'General Medicine', qualification: 'MD · Internal Medicine', nextSlot: '10:30 AM' },
  { id: 'd2', name: 'Dr. Vikram Sethi', dept: 'Cardiology', qualification: 'DM · Preventive Cardiology', nextSlot: '11:45 AM' },
  { id: 'd3', name: 'Dr. Kavita Rao', dept: 'Pediatrics', qualification: 'MD · Child Health', nextSlot: '02:15 PM' },
  { id: 'd4', name: 'Dr. Arjun Verma', dept: 'Dermatology', qualification: 'MD · Clinical Dermatology', nextSlot: '04:00 PM' },
];

const CLINIC_FAQS = [
  { q: 'Do I need a referral before booking a specialist?', a: 'No referral is needed for consultations at Carewell. You can book directly with any department.' },
  { q: 'Are teleconsultations available?', a: 'Yes, follow-up visits and initial general medicine consultations can be booked as video appointments.' },
  { q: 'How early should I arrive for diagnostics?', a: 'Please arrive 15 minutes ahead of scheduled lab or imaging appointments.' },
];

export default function DemoHealthcare() {
  const [selectedDept, setSelectedDept] = useState<(typeof DEPARTMENTS)[number]>('All');
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTORS[0].name);
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [patientName, setPatientName] = useState('');
  const [visitType, setVisitType] = useState<'In-Clinic' | 'Video'>('In-Clinic');
  const [bookedMsg, setBookedMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactSent, setContactSent] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visibleDoctors = DOCTORS.filter((d) => selectedDept === 'All' || d.dept === selectedDept);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    setBookedMsg(`Simulated ${visitType} appointment confirmed with ${selectedDoctor} at ${selectedTime} for ${patientName.trim()}.`);
  };

  return (
    <DemoShell brandName="Carewell" businessCategoryValue="Healthcare & Clinic">
      <div
        className="min-h-screen bg-[#F8FBFB] text-[#134E4A] overflow-x-hidden"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="bg-[#134E4A] text-teal-50 px-4 py-2 text-center text-[11px] sm:text-xs">
          Interactive Demo Website · Appointment slots & enquiries shown here are simulations.
        </div>

        {/* Healthcare Header */}
        <header className="sticky top-0 z-30 bg-[#F8FBFB]/95 backdrop-blur-md border-b border-teal-100">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#134E4A] whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <HeartPulse className="h-5 w-5 text-[#0D9488]" />
              <span>Carewell Clinic</span>
            </a>
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-teal-900/75">
              <a href="#departments" className="hover:text-[#0D9488]">Departments</a>
              <a href="#doctors" className="hover:text-[#0D9488]">Doctors</a>
              <a href="#appointment" className="hover:text-[#0D9488]">Book Visit</a>
              <a href="#faqs" className="hover:text-[#0D9488]">Patient FAQs</a>
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#appointment"
                className="rounded-full bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
              >
                Book Visit
              </a>
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                aria-label="Toggle clinic menu"
                className="md:hidden h-9 w-9 rounded-full border border-teal-200 flex items-center justify-center text-[#134E4A]"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <nav className="md:hidden border-t border-teal-100 bg-white px-4 py-3 flex flex-col gap-2 text-sm font-medium text-teal-900">
              <a href="#departments" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-teal-50">Departments</a>
              <a href="#doctors" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-teal-50">Doctors</a>
              <a href="#appointment" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-teal-50">Book Visit</a>
              <a href="#faqs" onClick={() => setMobileNavOpen(false)} className="py-2">Patient FAQs</a>
            </nav>
          )}
        </header>

        {/* Calm Hero */}
        <section id="top" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
              Thoughtful Outpatient & Preventive Care
            </p>
            <h1
              className="text-3xl sm:text-5xl font-bold leading-[1.08] text-[#134E4A]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Healthcare That Feels Calm, Clear, and Personal.
            </h1>
            <p className="text-sm sm:text-base text-teal-900/75 leading-relaxed max-w-lg">
              Same-week specialist consultations, transparent diagnostics, and unhurried primary care under one roof.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#appointment"
                className="rounded-full bg-[#0D9488] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
              >
                Schedule Consultation
              </a>
              <a
                href="#doctors"
                className="rounded-full border border-teal-200 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#134E4A] whitespace-nowrap"
              >
                Meet Our Doctors
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-teal-100 shadow-lg">
              <img
                src={DEMO_IMAGES.healthcare}
                alt="Carewell clinic reception lounge"
                referrerPolicy="no-referrer"
                className="w-full h-[250px] sm:h-[350px] md:h-[420px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Departments & Doctors */}
        <section id="doctors" className="py-12 sm:py-16 bg-white border-y border-teal-100">
          <div id="departments" className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Specialists & Departments
                </h2>
                <p className="text-sm text-teal-900/70 mt-1">Filter by department to select a doctor.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                      selectedDept === dept
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-teal-50 text-teal-900 hover:bg-teal-100'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-xl border border-teal-100 bg-[#F8FBFB] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center text-[#0D9488]">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold">{doc.name}</h3>
                    <div className="text-xs font-medium text-[#0D9488]">{doc.dept}</div>
                    <div className="text-xs text-teal-900/70">{doc.qualification} · Concept Profile</div>
                  </div>
                  <div className="pt-3 border-t border-teal-100 flex items-center justify-between text-xs">
                    <span className="text-teal-900/70">Next: {doc.nextSlot}</span>
                    <a
                      href="#appointment"
                      onClick={() => {
                        setSelectedDoctor(doc.name);
                        setSelectedTime(doc.nextSlot);
                      }}
                      className="font-semibold text-[#0D9488] hover:underline"
                    >
                      Select →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Appointment Booking & Clinic Info */}
        <section id="appointment" className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Book an Appointment
              </h2>
              <p className="text-sm text-teal-900/75 leading-relaxed">
                Choose in-clinic or video consultation and pick a convenient time slot.
              </p>
              <div className="rounded-xl border border-teal-100 bg-white p-5 space-y-3 text-xs text-teal-900/80">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#0D9488] shrink-0" />
                  <span>Mon – Sat · 8:30 AM – 7:30 PM</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#0D9488] shrink-0" />
                  <span>Concept Desk: +91 80 0000 1234</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-[#0D9488] shrink-0" />
                  <span>Same-day laboratory & pharmacy desk on site</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleBook}
              className="lg:col-span-7 rounded-2xl border border-teal-100 bg-white p-5 sm:p-8 space-y-4 shadow-sm"
            >
              <div className="flex gap-2">
                {(['In-Clinic', 'Video'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setVisitType(type)}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      visitType === type
                        ? 'border-[#0D9488] bg-teal-50 text-[#0D9488]'
                        : 'border-teal-100 text-teal-900/70'
                    }`}
                  >
                    {type} Consultation
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-teal-900/70 mb-1">Specialist</label>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full rounded-lg border border-teal-200 px-3 py-2.5 text-sm bg-white"
                  >
                    {DOCTORS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({d.dept})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-teal-900/70 mb-1">Preferred Slot</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full rounded-lg border border-teal-200 px-3 py-2.5 text-sm bg-white"
                  >
                    <option>10:30 AM</option>
                    <option>11:45 AM</option>
                    <option>02:15 PM</option>
                    <option>04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-teal-900/70 mb-1">Patient Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter patient name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full rounded-lg border border-teal-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#0D9488] py-3 text-sm font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
              >
                Confirm Simulated Appointment
              </button>

              {bookedMsg && (
                <div className="flex items-start gap-2 rounded-lg bg-teal-50 border border-teal-200 p-3 text-xs text-[#134E4A]">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <span>{bookedMsg}</span>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* FAQ & Contact */}
        <section id="faqs" className="py-12 sm:py-16 bg-white border-t border-teal-100">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Patient FAQs
              </h2>
              <div className="divide-y divide-teal-100 border-y border-teal-100">
                {CLINIC_FAQS.map((item, idx) => (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left font-semibold text-sm flex justify-between gap-3 cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <span>{openFaq === idx ? '−' : '+'}</span>
                    </button>
                    {openFaq === idx && <p className="mt-2 text-xs text-teal-900/75 leading-relaxed">{item.a}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Quick Clinic Message
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="space-y-3"
              >
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-teal-200 px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="How can our care coordinator help?"
                  className="w-full rounded-lg border border-teal-200 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#134E4A] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Send Message (Demo)
                </button>
                {contactSent && <p className="text-xs text-[#0D9488]">Simulated enquiry received.</p>}
              </form>
            </div>
          </div>
        </section>

        <footer className="border-t border-teal-100 py-8 px-4 sm:px-6 mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-teal-900/65 text-center">
          <span>Carewell Clinic · Concept Healthcare Website</span>
          <span>Live Demo built by TheWeb</span>
        </footer>
      </div>
    </DemoShell>
  );
}

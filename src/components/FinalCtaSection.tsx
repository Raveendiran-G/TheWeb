import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { MagneticButton } from './MagneticButton';

export function FinalCtaSection() {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative py-24 md:py-36 overflow-hidden bg-[#FAFAFA] dark:bg-[#080808]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(99, 102, 241, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 text-center space-y-8">
        <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[1.0] text-4xl sm:text-6xl lg:text-[78px] text-[#080808] dark:text-white mx-auto max-w-4xl">
          Your Next Big Thing
          <br />
          Starts Here.
        </h2>

        <p className="text-base sm:text-xl text-[#525252] dark:text-[#A1A1AA] max-w-xl mx-auto">
          Let’s create a website that works as hard as you do.
        </p>

        <div className="pt-2">
          <MagneticButton
            to="/contact"
            className="rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-8 py-4 text-base font-semibold text-white hover:opacity-90 transition-opacity"
          >
            <span>Let’s Build Your Website</span>
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

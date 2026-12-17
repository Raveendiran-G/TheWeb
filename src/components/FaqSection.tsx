import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/faqData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
              Questions & Answers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#080808] dark:text-white">
              Straightforward Answers.
            </h2>
            <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
              Everything you might want to know about timelines, pricing, ownership, and post-launch care.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 dark:divide-[#252525] border-y border-zinc-200 dark:border-[#252525]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#080808] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#6366F1] transition-colors">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 dark:border-[#252525]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

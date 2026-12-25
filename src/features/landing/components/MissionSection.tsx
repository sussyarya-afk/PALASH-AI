import React from 'react';

export function MissionSection() {
  return (
    <section id="mission" className="bg-[#F7F3E8] px-6 py-24 text-[#101713] sm:px-10 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E87836] uppercase">
            Our Mission
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14281D] sm:text-4xl lg:text-5xl">
            Education without language barriers.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-[#101713]/80 sm:text-lg lg:col-span-7">
          <p>
            Across rural and tribal India, millions of children begin school in a
            language different from the one spoken at home. When foundational
            literacy and numeracy are taught in an unfamiliar tongue, curiosity
            gives way to confusion before learning even begins.
          </p>
          <p>
            PALASH AI exists to change that reality. Our vision is accessible,
            culturally grounded, and personalized education—empowering teachers to
            meet every child in their mother tongue without adding administrative
            burden.
          </p>
        </div>
      </div>
    </section>
  );
}

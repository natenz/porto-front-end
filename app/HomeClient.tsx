"use client";

import { Motion, MotionProvider, fadeUp, domAnimation } from "@/components/Motion";

export default function HomeClient({ profile, experiences }: any) {
  return (
    <MotionProvider features={domAnimation}>
      <main className="mx-auto max-w-3xl px-6 py-24">
        {/* HERO */}
        <Motion.section initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }} className="mb-28">
          <h1 className="text-5xl font-bold">{profile.name}</h1>
          <h2 className="mt-4 text-2xl text-zinc-500">{profile.role}</h2>
        </Motion.section>

        {/* EXPERIENCE */}
        <section className="space-y-12">
          {experiences.map((exp: any, i: number) => (
            <Motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="border p-6 rounded-xl"
            >
              <strong>{exp.role}</strong>
            </Motion.div>
          ))}
        </section>
      </main>
    </MotionProvider>
  );
}

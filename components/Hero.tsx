"use client";

import { motion } from "framer-motion";
import PersonaBadge from "./PersonaBadge";

const variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (idx: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * idx,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 gradient-grid opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(247,102,44,0.14),rgba(11,18,32,0.9))]" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-6 text-center sm:px-12">
        <motion.div initial="hidden" animate="visible" custom={0} variants={variants}>
          <PersonaBadge />
        </motion.div>
        <motion.h1
          className="text-balance text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl"
          initial="hidden"
          animate="visible"
          custom={1}
          variants={variants}
        >
          Build systems that outlast uncertainty and create a sanctuary for those you steward.
        </motion.h1>
        <motion.p
          className="mx-auto max-w-3xl text-pretty text-lg text-slate-300"
          initial="hidden"
          animate="visible"
          custom={2}
          variants={variants}
        >
          You pursue stability with intellect, loyalty, and quiet intensity. This workshop distills a playbook for
          analytical builders who pair rigorous thinking with responsibility—crafting dependable platforms, securing
          livelihoods, and advancing meaningful progress.
        </motion.p>
      </div>
    </section>
  );
}

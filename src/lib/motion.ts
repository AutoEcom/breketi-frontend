import type { Transition, Variants } from "framer-motion";

export const easePremium: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const softTransition: Transition = {
  duration: 0.5,
  ease: easePremium,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easePremium },
  },
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

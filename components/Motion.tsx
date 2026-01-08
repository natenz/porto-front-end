"use client";

import { LazyMotion, domAnimation, m } from "framer-motion";

export const MotionProvider = LazyMotion;
export const Motion = m;
export { domAnimation };

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

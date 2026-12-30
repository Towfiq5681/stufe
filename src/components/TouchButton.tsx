"use client";

import * as motion from "motion/react-m";
import type { ComponentProps } from "react";
import { touchMotion } from "@/lib/motion";

export default function TouchButton(props: ComponentProps<typeof motion.button>) {
  return <motion.button {...touchMotion} {...props} />;
}

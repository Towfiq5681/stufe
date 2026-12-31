"use client";

import * as motion from "motion/react-m";
import type { ComponentProps } from "react";
import { popMotion, touchMotion } from "@/lib/motion";

export default function TouchButton({
  pop,
  ...props
}: ComponentProps<typeof motion.button> & { pop?: boolean }) {
  return <motion.button {...(pop ? popMotion : touchMotion)} {...props} />;
}

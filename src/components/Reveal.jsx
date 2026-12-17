import React from "react";
import { motion } from "framer-motion";

/**
 * Fades + lifts children into view (with a slight 3D rotation) as they
 * enter the viewport. `delay` is in seconds, `y` is the starting offset.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  rotate = 3,
  once = true,
  as: Component = motion.div,
  style = {},
  ...rest
}) {
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, rotateX: rotate }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 800, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
}

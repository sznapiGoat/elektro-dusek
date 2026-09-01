'use client';

import * as React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger index — nudges the delay for items in a grid or list. */
  index?: number;
  as?: 'div' | 'section' | 'li' | 'article';
};

/**
 * Scroll-triggered entrance used across the site. One motion vocabulary
 * everywhere: 8px up, fade in, once. Anything more starts to feel decorative.
 */
export function Reveal({ children, className, index = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.5,
        delay: reduce ? 0 : Math.min(index * 0.07, 0.35),
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-64px' }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

/**
 * The light line drawing itself in — used once per page, under the hero.
 * Mirrors how the client's LED profiles switch on.
 */
export function DrawnLightLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.hr
      aria-hidden="true"
      className={`light-line origin-left ${className ?? ''}`}
      initial={{ scaleX: reduce ? 1 : 0, opacity: reduce ? 1 : 0.2 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

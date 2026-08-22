import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface StaggeredFadeProps {
  text: string;
  className?: string;
}

export default function StaggeredFade({ text, className }: StaggeredFadeProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  const chars = Array.from(text);

  return (
    <span ref={ref} className={className}>
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { delay: i * 0.07 } },
          }}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

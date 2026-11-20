import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

export const RevealImg = ({
  invert = false,
  ...props
}: HTMLMotionProps<"img"> & { invert?: boolean }) => {
  const f = (b: number) =>
    invert ? `blur(${b}px) invert(1)` : `blur(${b}px)`;
  return (
    <motion.img
      initial={{ opacity: 0, filter: f(6) }}
      whileInView={{ opacity: 1, filter: f(0) }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      {...props}
    />
  );
};

export const RevealBlur = ({
  children,
  className,
  delay = 0,
  duration = 0.9,
  amount = 0.15,
}: {
  children?: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  amount?: number;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, filter: "blur(6px)" }}
    whileInView={{ opacity: 1, filter: "blur(0px)" }}
    viewport={{ once: false, amount }}
    transition={{ duration, ease: "easeOut", delay }}
  >
    {children}
  </motion.div>
);

export const RevealVideo = ({
  src,
  className,
  containerClassName = "cursor-pointer",
  onClick,
  ...props
}: Omit<HTMLMotionProps<"video">, "onClick"> & {
  onClick?: () => void;
  containerClassName?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.5"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(6px)", "blur(0px)"]);
  return (
    <motion.div ref={ref} style={{ opacity, filter: blur }} onClick={onClick} className={containerClassName}>
      <motion.video
        src={src}
        className={className}
        autoPlay
        playsInline
        muted
        loop
        {...props}
      />
    </motion.div>
  );
};

export const RevealBox = ({
  children,
  className,
  direction = "top",
  delay = 0,
  duration = 0.9,
}: {
  children?: ReactNode;
  className?: string;
  direction?: "left" | "top";
  delay?: number;
  duration?: number;
}) => (
  <motion.div
    className={className}
    initial={{
      clipPath:
        direction === "left" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 100% 0%)",
    }}
    whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ duration, ease: "easeInOut", delay }}
  >
    {children}
  </motion.div>
);
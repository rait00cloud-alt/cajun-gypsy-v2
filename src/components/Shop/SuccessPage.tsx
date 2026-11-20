import { motion } from "framer-motion";

export default function SuccessPage() {
  return (
    <section className="w-full min-h-[75vh] flex flex-col justify-center items-center text-black gap-8 px-6 py-20">
      <div className="flex flex-col items-center gap-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-helvetica font-[800] uppercase tracking-tight"
        >
          Inquiry received
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-16 h-1 bg-white"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-md text-sm md:text-base font-helvetica font-[500] uppercase tracking-wide text-black/60 leading-relaxed"
        >
          Thank you for your inquiry. We will get back to you by e-mail soon.
        </motion.p>
      </div>

      <motion.a
        href="/"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="bg-black text-white px-10 py-4 font-helvetica font-[800] uppercase tracking-tight text-base hover:bg-black/80 transition-colors cursor-pointer"
      >
        Back to home
      </motion.a>
    </section>
  );
}
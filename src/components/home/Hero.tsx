"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NeuralCanvas } from "./NeuralCanvas";

const codeSnippet = `model = build_transformer(
  layers=12, heads=8
)
model.fit(X_train, y_train)
deploy(model, target="prod")`;

export function Hero() {
  return (
    <section className="ai-spotlight relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Gradient mesh background */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-navy">
        <div className="absolute -top-40 left-1/4 h-[32rem] w-[32rem] animate-drift rounded-full bg-royal/30 blur-[140px]" />
        <div className="absolute top-1/3 -right-20 h-[28rem] w-[28rem] animate-drift rounded-full bg-electric/20 blur-[140px]" style={{ animationDelay: "4s" }} />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-drift rounded-full bg-gold/10 blur-[120px]" style={{ animationDelay: "8s" }} />
      </div>

      <div className="absolute inset-0 -z-10">
        <NeuralCanvas />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold"
          >
            Industry-Level AI Projects &amp; Deployment
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            From Idea to{" "}
            <span className="text-gradient-electric">Deployment.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted"
          >
            Build industry-level AI projects that impress recruiters. We
            design, build, and deploy real machine learning systems, then
            hand you the mentorship to defend every decision behind them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/contact" size="lg">
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/projects" variant="secondary" size="lg">
              <PlayCircle className="h-4 w-4" />
              View Projects
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-faint"
          >
            <span>500+ Students Guided</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>100+ Projects Delivered</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>95% Client Satisfaction</span>
          </motion.div>
        </div>

        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass w-full max-w-sm rounded-2xl p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-electric" />
              <span className="text-xs font-semibold text-ink-muted">
                train_model.py
              </span>
            </div>
            <pre className="overflow-x-auto text-xs leading-relaxed text-electric/90">
              <code>{codeSnippet}</code>
            </pre>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass absolute -bottom-8 -right-2 w-56 rounded-2xl p-5 shadow-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
              Illustrative system
            </p>
            <p className="mt-2 text-3xl font-bold text-gradient-gold">AI Workflow</p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "82%" }}
                transition={{ duration: 1.2, delay: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-royal to-gold"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="ai-float glass absolute -top-10 -left-6 flex items-center gap-2 rounded-full px-4 py-2 shadow-2xl"
          >
            <span className="h-2 w-2 animate-pulse-slow rounded-full bg-gold" />
            <span className="text-xs font-medium text-white">
              AI project showcase
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/common/Container";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-obsidian" data-testid="not-found-page">
      <div className="absolute inset-0 bg-blueprint-grid opacity-60" aria-hidden="true" />
      <div className="spotlight absolute inset-0" aria-hidden="true" />
      <Container className="relative text-center">
        <p className="font-display text-[26vw] font-extrabold leading-none sm:text-[10rem]">
          <span className="text-outline">404</span>
        </p>
        <h1 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          This page got lost in the circuit.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-slate-400">
          The link may be old or the page may have moved. Let's get you back to working hardware.
        </p>
        <Link
          href="/"
          data-testid="not-found-home-link"
          className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-accent-gradient px-8 py-4 text-sm font-bold text-obsidian shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </Container>
    </section>
  );
}

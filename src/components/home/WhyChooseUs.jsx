import {
  MonitorSmartphone,
  Cpu,
  Wrench,
  CircuitBoard,
  Cctv,
  Headset,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";

const HIGHLIGHTS = [
  { icon: MonitorSmartphone, title: "Computer Sales", text: "Laptops, desktops and printers from leading brands — matched to your budget and use case." },
  { icon: Cpu, title: "Custom PC Building", text: "Hand-assembled gaming and workstation rigs, cable-managed and stress-tested before handover." },
  { icon: Wrench, title: "Repair & Maintenance", text: "Laptop, desktop and printer repair with honest diagnosis — fix first, replace only when needed." },
  { icon: CircuitBoard, title: "Hardware Solutions", text: "Genuine components and upgrades: processors, graphics cards, RAM, SSDs and more." },
  { icon: Cctv, title: "CCTV Installation", text: "Complete surveillance for homes, shops and offices — cameras, DVR/NVR and mobile viewing." },
  { icon: Headset, title: "Technical Assistance", text: "Software installation, troubleshooting and patient, plain-language support after every sale." },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-28" data-testid="why-choose-us-section">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Why Elegant Computers"
          title="One local team for the whole machine room."
          description="A complete computer and technology solutions provider in Madhyamgram — not just a hardware store."
          theme="light"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08} className="h-full">
              <div
                data-testid={`why-choose-card-${i}`}
                className="group h-full rounded-2xl border border-ink/8 bg-stone-50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-volt/40 hover:bg-white hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient text-obsidian shadow-glow-sm">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-base font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

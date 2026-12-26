import Image from "next/image";
import type { SiteContent } from "@/types/content";
import { basePath } from "@/lib/site";

export function CommercialHeroVisual({ content }: { content: SiteContent["hero"] }) {
  return (
    <figure className="hero-visual-enter relative isolate overflow-hidden rounded-[1.75rem] border border-white/20 bg-graphite p-5 text-warm-white shadow-[0_30px_70px_rgba(5,18,11,0.32)] sm:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(156,203,59,0.18),transparent_43%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_48%)]" />
      <div aria-hidden="true" className="surface-grid pointer-events-none absolute inset-0 opacity-55" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-avocado/15" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[0.7rem] font-bold uppercase leading-5 tracking-[0.14em] text-avocado">{content.visualInputLabel}</p>
          <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-avocado shadow-[0_0_0_5px_rgba(156,203,59,0.16)]" />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {content.visualInputs.map((input) => (
            <li className="hero-signal-chip rounded-full border border-white/25 bg-white/[0.08] px-3 py-1.5 font-mono text-[0.7rem] font-semibold text-warm-white" key={input}>{input}</li>
          ))}
        </ul>

        <div aria-hidden="true" className="hero-signal-route mx-auto mt-4 h-5 w-1" />

        <div className="relative overflow-hidden rounded-[1.45rem] border border-avocado/35 bg-[#173b25] px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-7">
          <div aria-hidden="true" className="hero-neural-stage pointer-events-none relative mx-auto grid h-52 w-52 place-items-center sm:h-60 sm:w-60">
            <span className="hero-neural-halo absolute inset-[9%] rounded-full" />
            <span className="hero-neural-orbit hero-neural-orbit-outer absolute inset-0 rounded-full" />
            <span className="hero-neural-orbit hero-neural-orbit-inner absolute inset-[11%] rounded-full" />
            <span className="hero-neural-mote hero-neural-mote-one absolute rounded-full" />
            <span className="hero-neural-mote hero-neural-mote-two absolute rounded-full" />
            <span className="hero-neural-mote hero-neural-mote-three absolute rounded-full" />
            <span className="hero-neural-mote hero-neural-mote-four absolute rounded-full" />
            <Image
              alt=""
              className="hero-neural-brain relative h-44 w-44 select-none object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.38)] sm:h-52 sm:w-52"
              draggable={false}
              height={256}
              src={`${basePath}/brand/sensel-neural-brain-avocado-core-v2.png`}
              unoptimized
              width={256}
            />
            <Image
              alt=""
              className="hero-neural-glint absolute h-44 w-44 select-none object-contain sm:h-52 sm:w-52"
              draggable={false}
              height={256}
              src={`${basePath}/brand/sensel-neural-brain-avocado-core-v2.png`}
              unoptimized
              width={256}
            />
            <svg aria-hidden="true" className="hero-neural-circuit absolute inset-0 h-full w-full" focusable="false" viewBox="0 0 240 240">
              <ellipse className="hero-avocado-core-glow" cx="117" cy="97" rx="23" ry="29" />
              <g className="hero-neural-firing" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path className="hero-neural-path hero-neural-path-one" d="M54 116 C67 117 73 105 79 88 C85 99 92 104 103 106 C108 104 112 98 119 96" pathLength="100" />
                <path className="hero-neural-path hero-neural-path-two" d="M120 97 C130 84 138 84 149 92 C158 93 163 95 169 101 C178 105 184 115 189 122" pathLength="100" />
                <path className="hero-neural-path hero-neural-path-three" d="M70 131 C85 128 93 137 105 139 C120 134 130 139 136 143 C148 139 154 130 163 124 C176 124 185 125 190 121" pathLength="100" />
                <path className="hero-neural-path hero-neural-path-four" d="M106 139 C116 147 126 151 129 163 L134 173" pathLength="100" />
              </g>
              <g className="hero-neural-synapses">
                <circle cx="79" cy="88" r="2.5" />
                <circle cx="103" cy="106" r="2.5" />
                <circle cx="149" cy="92" r="2.5" />
                <circle cx="169" cy="101" r="2.5" />
                <circle cx="136" cy="143" r="2.5" />
                <circle cx="163" cy="124" r="2.5" />
                <circle cx="129" cy="163" r="2.5" />
              </g>
            </svg>
          </div>
          <div className="relative text-center">
            <p className="text-xl font-black tracking-[-0.04em] text-warm-white sm:text-2xl">{content.visualCoreLabel}</p>
            <p className="mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/80">{content.visualCoreCaption}</p>
          </div>
          <div className="relative mt-5 flex items-center gap-3 rounded-xl border border-white/20 bg-graphite/75 px-4 py-3 sm:ml-auto sm:max-w-[15rem]">
            <Image alt="" className="guardian-greeting h-10 w-10 shrink-0 object-contain" height={48} src={`${basePath}/brand/sensel-guardian-wave.svg`} unoptimized width={48} />
            <div>
              <p className="text-xs font-bold text-warm-white">{content.guardianLabel}</p>
              <p className="mt-0.5 text-xs leading-4 text-white/80">{content.guardianSummary}</p>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="hero-outcome-route mx-auto h-5 w-px bg-gradient-to-b from-avocado/70 to-avocado/20" />
        <ol className="grid grid-cols-3 gap-2">
          {content.visualOutputs.map((output, index) => (
            <li className="hero-outcome-card min-w-0 rounded-xl border border-white/20 bg-white/[0.08] px-2 py-3 text-center" key={output}>
              <span aria-hidden="true" className="block font-mono text-[0.65rem] font-bold text-avocado">0{index + 1}</span>
              <span className="mt-1 block text-xs font-bold text-warm-white sm:text-sm">{output}</span>
            </li>
          ))}
        </ol>
        <figcaption className="mt-4 border-t border-white/15 pt-3 text-xs leading-5 text-white/75">{content.visualCaption}</figcaption>
      </div>
    </figure>
  );
}

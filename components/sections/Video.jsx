'use client';
import { motion } from 'framer-motion';
import { Play, Volume2, ExternalLink, ArrowUpRight } from 'lucide-react';
import FadeUp from '@/components/ui/FadeUp';

const VIDEO_ID = 'Nvflsh2b4Jw';
const START = 887;
const YT_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}&t=${START}s`;

const MORE_VIDEOS = [
  {
    id: '7bZ3sXrHIOM',
    tag: 'Bali Yatra Song 2026',
    title: 'Ama Kataka',
    odia: 'ଆମ କଟକ',
  },
  {
    id: 'ttoSoNMpufc',
    tag: 'Documentary Film',
    title: 'Mun Kataka Kahuchhi 2',
    odia: 'ମୁଁ କଟକ କହୁଛି',
  },
];

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

function VideoCard({ id, tag, title, odia }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noreferrer"
      data-cursor="cta"
      data-cursor-label="Watch"
      aria-label={`Watch ${title}, ${tag}, on YouTube (opens in new tab)`}
      className={`group block rounded-lg md:rounded-xl outline-none transition-transform duration-500 ${EASE} hover:-translate-y-1.5 active:translate-y-0 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-4 focus-visible:ring-offset-ink motion-reduce:transform-none motion-reduce:transition-none`}
    >
      <div className="relative aspect-video overflow-hidden rounded-lg md:rounded-xl border border-white/10 bg-ink transition-[border-color,box-shadow] duration-500 group-hover:border-lime/50 group-hover:shadow-2xl group-hover:shadow-lime/10">
        <img
          src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
          alt=""
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${EASE} group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transform-none`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent transition-opacity duration-500 group-hover:opacity-70" />

        {/* Play button */}
        <span className="absolute bottom-3 left-3 md:bottom-5 md:left-5">
          <span className="absolute inset-0 rounded-full border border-lime/60 transition-all duration-700 group-hover:scale-[1.6] group-hover:opacity-0 motion-reduce:hidden" />
          <span className={`relative grid place-items-center w-11 h-11 md:w-14 md:h-14 rounded-full bg-lime text-ink shadow-xl shadow-ink/40 transition-all duration-500 ${EASE} group-hover:scale-110 group-hover:bg-white group-focus-visible:bg-white motion-reduce:transform-none`}>
            <Play className="w-4 h-4 md:w-5 md:h-5 fill-current ml-0.5" strokeWidth={0} />
          </span>
        </span>
      </div>

      {/* Caption */}
      <div className="flex items-start justify-between gap-4 pt-4 md:pt-5">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 flex items-center gap-2">
            <span className={`h-px w-4 bg-lime transition-all duration-500 ${EASE} group-hover:w-8 group-focus-visible:w-8`} />
            {tag}
          </p>
          <h3 className="mt-2 font-display font-medium text-2xl md:text-3xl leading-tight tracking-[-0.02em] transition-colors duration-300 group-hover:text-lime group-focus-visible:text-lime">
            {title}
          </h3>
          <p lang="or" className="mt-1 text-sm text-white/45 transition-colors duration-300 group-hover:text-white/70">
            {odia}
          </p>
        </div>

        {/* Arrow: the icon slides out and a second one slides in */}
        <span className="relative shrink-0 grid place-items-center w-10 h-10 overflow-hidden rounded-full border border-white/15 text-white/70 transition-colors duration-300 group-hover:bg-lime group-hover:border-lime group-hover:text-ink group-focus-visible:bg-lime group-focus-visible:text-ink">
          <ArrowUpRight className={`w-4 h-4 transition-transform duration-500 ${EASE} group-hover:translate-x-7 group-hover:-translate-y-7 motion-reduce:transform-none`} />
          <ArrowUpRight className={`absolute w-4 h-4 -translate-x-7 translate-y-7 transition-transform duration-500 ${EASE} group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden`} />
        </span>
      </div>
    </a>
  );
}

export default function Video() {
  return (
    <section id="watch" className="py-20 md:py-32 bg-white/[0.015] border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-14">
          <FadeUp>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-lime rounded-full pulse-dot" />
              In Conversation
            </p>
            <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-[-0.025em] text-balance">
              Celebrating the soul of the <span className="text-lime italic font-light">Millennium City</span>.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="max-w-sm text-white/65 text-sm md:text-base">
            <p>A tribute to Silver City Kataka.</p>
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <a
            href={YT_URL}
            target="_blank"
            rel="noreferrer"
            data-cursor="cta"
            data-cursor-label="Watch"
            aria-label="Watch on YouTube"
            className="relative aspect-video w-full overflow-hidden rounded-lg md:rounded-xl border border-white/10 bg-ink shadow-2xl shadow-lime/[0.03] group block"
          >
            {/* Thumbnail */}
            <img
              src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
              alt="Featured interview thumbnail"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10 group-hover:from-ink/90 transition-colors" />

            {/* Centre play button */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute inset-0 grid place-items-center"
            >
              <span className="relative">
                <span className="absolute inset-0 rounded-full border border-lime/50 scale-100 group-hover:scale-150 opacity-100 group-hover:opacity-0 transition-all duration-700" />
                <span className="absolute -inset-3 rounded-full border border-lime/30 scale-100 group-hover:scale-150 opacity-100 group-hover:opacity-0 transition-all duration-1000" />
                <span className="relative grid place-items-center w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-full bg-lime text-ink group-hover:bg-white transition-colors shadow-xl shadow-lime/20">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-10 md:h-10 fill-current ml-0.5 md:ml-1" strokeWidth={0} />
                </span>
              </span>
            </motion.div>

            {/* Top-left tag */}
            <div className="absolute top-3 left-3 md:top-5 md:left-5 inline-flex items-center gap-2 bg-ink/70 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1 md:px-4 md:py-1.5 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-lime pulse-dot" />
              Featured Interview
            </div>

            {/* Top-right "open" badge */}
            <div className="absolute top-3 right-3 md:top-5 md:right-5 inline-flex items-center gap-1.5 bg-ink/70 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1 md:px-4 md:py-1.5 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-white/85 group-hover:bg-lime group-hover:text-ink group-hover:border-lime transition-colors">
              YouTube <ExternalLink className="w-3 h-3" />
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 flex items-end justify-between gap-4 text-white">
              <div className="min-w-0">
                {/* <p className="font-display italic text-lg sm:text-2xl md:text-3xl leading-tight text-balance">
                  A long-form chat on craft &amp; communication.
                </p> */}
                <p className="hidden sm:flex mt-2 items-center gap-3 font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/60">
                  <Volume2 className="w-3.5 h-3.5" />
                  Watch with sound &middot; opens in new tab
                </p>
              </div>
              <span className="shrink-0 hidden sm:inline-flex items-center gap-2 font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-lime">
                Watch now
                <span className="inline-block w-6 h-px bg-lime transition-all duration-500 group-hover:w-10" />
              </span>
            </div>
          </a>
        </FadeUp>

        <div className="mt-8 md:mt-12 grid gap-10 sm:grid-cols-2 sm:gap-5 md:gap-8">
          {MORE_VIDEOS.map((video, i) => (
            <FadeUp key={video.id} delay={i * 0.12}>
              <VideoCard {...video} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

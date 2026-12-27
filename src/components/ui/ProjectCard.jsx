import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'

export default function ProjectCard({ project }) {
  const { title, description, tags = [], image, liveUrl, repoUrl, year } = project
  const cover = image || '/images/project-placeholder.svg'

  return (
    <article className="project-card group">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={cover}
          alt={`${title} project preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-brand-slate">
            {year || 'Project'}
          </span>
          <div className="flex items-center gap-2">
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code on GitHub`}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-cloud transition-colors hover:border-brand-orange hover:bg-brand-orange/10"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} live site`}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-cloud transition-colors hover:border-brand-orange hover:bg-brand-orange/10"
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.04em] text-cloud">
          {title}
        </h3>
        <p className="mt-3 text-[0.93rem] leading-relaxed text-slate-300">{description}</p>

        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2 pt-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brand-slate"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

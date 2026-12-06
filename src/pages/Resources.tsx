import { RESOURCES } from '../data/resources'
import { resourcesMeta, useDocumentMeta } from '../lib/seo'

/** Hand-picked outside sites worth bookmarking. */
export function Resources() {
  const meta = resourcesMeta()
  useDocumentMeta(meta.title, meta.description)
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[26px] font-bold">Links</h1>
        <p className="text-ink-2 mt-1.5">Other sites worth keeping handy.</p>
      </header>

      <ul>
        {RESOURCES.map((r) => (
          <li key={r.id} className="border-rule border-b first:border-t">
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:bg-surface block py-3.5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-slab text-[19px] font-semibold">{r.name}</span>
                <span className="leader" />
                <span className="label text-accent shrink-0">{r.kind} ↗</span>
              </div>
              <p className="text-ink-2 mt-0.5 text-[13.5px] leading-snug">{r.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

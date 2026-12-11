import Image from "next/image";
import { CATALOG_PHOTOS, STORE_PHOTOS, STORE_VIDEOS } from "@/data/media";
import { BUSINESS } from "@/lib/business";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/credits",
  "Photo & Video Credits",
  "Credits for the photographs and video on the SMD GUNS & AMMO website.",
);

export default function CreditsPage() {
  const licensed = Object.entries(CATALOG_PHOTOS);
  const store = Object.entries(STORE_PHOTOS);

  return (
    <section className="bg-obsidian pb-24 pt-16 sm:pt-24">
      <div className="wrap">
        <span className="eyebrow">Credits</span>
        <h1 className="display mt-5 text-[clamp(3rem,8vw,6.4rem)] text-bone">Photo &amp; video credits</h1>
        <p className="mt-5 max-w-[64ch] text-[15px] leading-relaxed text-sand">
          Every image on this site is a real photograph. Photos and clips marked as the store&apos;s were taken and
          posted by {BUSINESS.name} on Instagram ({BUSINESS.instagramHandle}). Catalog photos of specific models are
          used under the licenses below; they show the model, not necessarily the exact item at the counter.
        </p>

        <h2 className="sub mt-14 text-[22px] text-bone">The store&apos;s own photos &amp; video</h2>
        <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-10">
          {store.map(([key, photo]) => (
            <li key={key}>
              <a
                href={photo.post}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-square overflow-hidden rounded-md border border-line-bone"
                aria-label={`${key.replace(/-/g, " ")} — view the post`}
              >
                <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mono mt-3 text-[11px] text-sand">
          Video: {Object.keys(STORE_VIDEOS).length} range clips posted by {BUSINESS.instagramHandle}.
        </p>

        <h2 className="sub mt-14 text-[22px] text-bone">Licensed catalog photos</h2>
        <ul className="mt-5 divide-y divide-line-bone border-y border-line-bone">
          {licensed.map(([key, c]) => (
            <li key={key} className="flex items-center gap-4 py-3">
              <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded border border-line-bone">
                <Image src={c.src} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1 text-[13px] leading-snug text-bone">
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="hover:text-blaze-bright">
                  {c.title}
                </a>
                <span className="block text-[12px] text-sand">
                  {c.author} ·{" "}
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}{" "}
                  · resized
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

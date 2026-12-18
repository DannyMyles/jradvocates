import Image from "next/image";
import Link from "next/link";
import type { PracticeArea } from "@/content/practice-areas";
import { ArrowIcon } from "./ui";

/** A practice area as a card: photo, title, one-line summary. Used on the home page and the Practice Areas index. */
export function PracticeCard({ area, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" }: { area: PracticeArea; sizes?: string }) {
  return (
    <Link
      href={`/service/${area.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[box-shadow,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-bordeaux/30 hover:shadow-[0_22px_44px_-30px_rgba(116,36,31,0.45)]"
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-sand">
        <Image
          src={area.image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.04]"
        />
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="flex items-start justify-between gap-4">
          <span className="h4 group-hover:text-bordeaux">{area.title}</span>
          <span
            aria-hidden
            className="grid h-8 w-8 flex-none place-items-center bg-blush text-bordeaux transition-colors duration-200 group-hover:bg-bordeaux group-hover:text-white"
          >
            <ArrowIcon className="h-3.5 w-3.5 -rotate-45 transition-[rotate] duration-200 group-hover:rotate-0" />
          </span>
        </span>
        <span className="mt-2 block text-[1rem] leading-relaxed text-stone">{area.summary}</span>
      </span>
    </Link>
  );
}

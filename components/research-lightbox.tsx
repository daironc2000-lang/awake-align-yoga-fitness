'use client'

import Image from 'next/image'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export function ResearchLightbox({
  source = 'pilates',
}: {
  source?: 'pilates' | 'yoga'
}) {
  const isYoga = source === 'yoga'
  const image = isYoga ? '/images/yoga-research.png' : '/images/research-source.jpg'
  const label = isYoga ? 'Awake & Align Yoga & Fitness yoga research' : 'Awake & Align Yoga & Fitness Pilates research'

  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Open full-size ${label} document screenshot`}
        className="group relative w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] border border-border text-left shadow-sm transition-shadow duration-500 hover:shadow-xl"
      >
        <Image
          src={image}
          alt={`Screenshot of the original ${label} document showing audience needs, barriers, and desired outcomes`}
          width={1200}
          height={1500}
          className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-all duration-300 group-hover:bg-foreground/10 group-hover:opacity-100">
          <span className="rounded-full bg-background px-5 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground shadow-sm">
            Click to expand
          </span>
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-border bg-card p-2 sm:p-4">
        <DialogTitle className="sr-only">Full-size customer research document</DialogTitle>
        <Image
          src={image}
          alt={`Full-size screenshot of the original ${label} document showing audience needs, barriers, and desired outcomes`}
          width={1200}
          height={1500}
          className="h-auto w-full rounded-[1rem]"
        />
      </DialogContent>
    </Dialog>
  )
}

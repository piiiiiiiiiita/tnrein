"use client"

import Image from "next/image"
import {
  type PointerEvent,
  type ReactNode,
  useMemo,
  useRef,
  useState,
} from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeading } from "@/components/page-ui"
import { cn } from "@/lib/cn"
import type { ReferenceItem } from "@/lib/reference-items"

type ReferenceCarouselProps = {
  items: ReferenceItem[]
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  className?: string
}

type DragState = {
  active: boolean
  startX: number
  deltaX: number
}

const idleDragState: DragState = {
  active: false,
  startX: 0,
  deltaX: 0,
}

export function ReferenceCarousel({
  items,
  eyebrow,
  title,
  description,
  className,
}: ReferenceCarouselProps) {
  const pageSize = 3
  const pages = useMemo(() => {
    const result: ReferenceItem[][] = []

    for (let index = 0; index < items.length; index += pageSize) {
      result.push(items.slice(index, index + pageSize))
    }

    return result
  }, [items])
  const [page, setPage] = useState(0)
  const dragRef = useRef<DragState>(idleDragState)
  const [drag, setDragState] = useState<DragState>(idleDragState)

  const pageCount = pages.length
  const currentPage = Math.min(page, Math.max(pageCount - 1, 0))

  const goToPage = (nextPage: number) => {
    setPage(Math.max(0, Math.min(nextPage, pageCount - 1)))
  }

  const syncDrag = (nextDrag: DragState) => {
    dragRef.current = nextDrag
    setDragState(nextDrag)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (pageCount <= 1) return
    if (event.pointerType === "mouse" && event.button !== 0) return

    event.currentTarget.setPointerCapture(event.pointerId)
    syncDrag({
      active: true,
      startX: event.clientX,
      deltaX: 0,
    })
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const currentDrag = dragRef.current

    if (!currentDrag.active) return

    const rawDelta = event.clientX - currentDrag.startX
    const atStart = currentPage === 0 && rawDelta > 0
    const atEnd = currentPage === pageCount - 1 && rawDelta < 0
    const deltaX = atStart || atEnd ? rawDelta * 0.3 : rawDelta

    syncDrag({
      ...currentDrag,
      deltaX,
    })
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const currentDrag = dragRef.current

    if (!currentDrag.active) return

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    const threshold = Math.min(120, event.currentTarget.clientWidth * 0.16)
    const deltaX = currentDrag.deltaX

    syncDrag(idleDragState)

    if (deltaX <= -threshold) {
      goToPage(currentPage + 1)
    } else if (deltaX >= threshold) {
      goToPage(currentPage - 1)
    }
  }

  const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    syncDrag(idleDragState)
  }

  return (
    <div className={cn("w-full", className)}>
      <SectionHeading
        align="center"
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleClassName="max-w-3xl"
      />

      <div className="mt-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Předchozí stránka referencí"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 0}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111a4a]/60 text-secondary transition-colors duration-300 hover:border-white/20 hover:bg-[#111a4a] disabled:cursor-not-allowed disabled:opacity-40">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Další stránka referencí"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === pageCount - 1}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111a4a]/60 text-secondary transition-colors duration-300 hover:border-white/20 hover:bg-[#111a4a] disabled:cursor-not-allowed disabled:opacity-40">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {pages.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Přejít na stránku ${index + 1} z ${pageCount} referencí`}
              aria-current={index === currentPage ? "page" : undefined}
              onClick={() => goToPage(index)}
              className={cn(
                "h-2.5 w-2.5 rounded-full border transition-colors duration-300",
                index === currentPage
                  ? "border-secondary bg-secondary"
                  : "border-white/20 bg-white/10 hover:border-white/40 hover:bg-white/20",
              )}
            />
          ))}
        </div>

        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
          {String(currentPage + 1).padStart(2, "0")} /{" "}
          {String(pageCount).padStart(2, "0")}
        </div>
      </div>

      <div
        className="mt-8 cursor-grab overflow-hidden touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}>
        <div
          className={cn(
            "flex ease-out",
            drag.active ? "transition-none" : "transition-transform duration-700",
          )}
          style={{
            transform: `translateX(calc(-${currentPage * 100}% + ${drag.deltaX}px))`,
          }}>
          {pages.map((pageItems, pageIndex) => (
            <div key={pageIndex} className="w-full shrink-0">
              <div className="grid gap-6 lg:grid-cols-3">
                {pageItems.map((item) => (
                  <div key={item.title} className="group overflow-hidden">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        draggable={false}
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111415]/92 via-[#111415]/18 to-transparent" />
                      <span className="absolute left-5 top-5 rounded-lg bg-[#0000004d]/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white text-opacity-50 backdrop-blur-xl">
                        {item.tag}
                      </span>
                    </div>
                    <div className="pt-5">
                      <h3 className="font-display text-headline-sm text-on-surface">
                        {item.title}
                      </h3>
                      <div className="mt-4 h-px w-full bg-white/10" />
                      <p className="mt-4 text-body-md text-on-surface-variant">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

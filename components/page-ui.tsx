import Image from "next/image"
import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { cn } from "@/lib/cn"

type HeroProps = {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  image: string
  alt: string
  align?: "left" | "center"
  children?: ReactNode
  sectionClassName?: string
  imageClassName?: string
  overlayClassName?: string
  contentClassName?: string
}

export function Hero({
  eyebrow,
  title,
  description,
  image,
  alt,
  align = "center",
  children,
  sectionClassName,
  imageClassName,
  overlayClassName,
  contentClassName,
}: HeroProps) {
  return (
    <section
      className={cn("relative overflow-hidden bg-[#111415]", sectionClassName)}>
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className={cn("object-cover", imageClassName)}
        />
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-b from-[#111415]/20 via-[#111415]/75 to-[#111415]",
            overlayClassName,
          )}
        />
      </div>
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-container-max px-gutter",
          align === "center" ? "text-center" : "text-left",
        )}>
        <div
          className={cn(
            "animate-reveal",
            align === "center"
              ? "mx-auto flex max-w-4xl flex-col items-center"
              : "max-w-3xl",
            contentClassName,
          )}>
          {eyebrow ? (
            <p className="mb-6 text-[12px] font-semibold uppercase tracking-[0.22em] text-secondary">
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={cn(
              "font-display text-headline-lg-mobile text-on-surface md:text-[44px] md:leading-[66px]",
              align === "center" ? "max-w-3xl" : "max-w-3xl",
            )}>
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                "mt-6 max-w-2xl text-body-lg text-on-surface-variant",
                align === "center" ? "mx-auto" : "",
              )}>
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-10">{children}</div> : null}
        </div>
      </div>
    </section>
  )
}

type SectionHeadingProps = {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  className?: string
  titleClassName?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center"
          ? "mx-auto max-w-4xl text-center flex flex-col items-center justify-center"
          : "",
        className,
      )}>
      {eyebrow ? (
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-secondary">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-headline-lg-mobile text-on-surface md:text-headline-lg",
          titleClassName,
        )}>
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-3xl md:max-w-4xl text-body-lg text-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  )
}

type GlassCardProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode
}

export function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-lg border border-white/10 bg-[#111a4a]/45 backdrop-blur-xl",
        className,
      )}>
      {children}
    </div>
  )
}

type MetricCardProps = {
  value: ReactNode
  label: ReactNode
}

export function MetricCard({ value, label }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-[#111a4a]/45 p-6 text-center backdrop-blur-xl">
      <div className="font-display text-headline-lg text-secondary">
        {value}
      </div>
      <div className="mt-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
        {label}
      </div>
    </div>
  )
}

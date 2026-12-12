type GiftPageHeaderProps = {
  eyebrow: string
  title: string
  description: string
}

export function GiftPageHeader({
  eyebrow,
  title,
  description,
}: GiftPageHeaderProps) {
  return (
    <>
      <p className="mt-4 font-hand text-2xl text-berry">{eyebrow}</p>
      <h1 className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-plum/75">
        {description}
      </p>
    </>
  )
}
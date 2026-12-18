// components/menu-icon.tsx
export function MenuIcon() {
  return (
    <span className="flex w-7 flex-col gap-1.5" aria-hidden="true">
      {/* Øverste strek */}
      <span className="dark:bg-krem h-0.5 w-full rounded-full bg-foreground" />
      {/* Midten: rød dott + kortere strek */}
      <span className="flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-primary" />
        <span className="dark:bg-krem h-0.5 flex-1 rounded-full bg-foreground" />
      </span>
      {/* Nederste strek */}
      <span className="dark:bg-krem h-0.5 w-full rounded-full bg-foreground" />
    </span>
  )
}

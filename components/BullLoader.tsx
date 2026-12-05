export default function BullLoader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-32">
      {/* bull-shaped stencil */}
      <div className="relative size-40 mask-[url(/bull.svg)] mask-contain mask-center mask-no-repeat">
        {/* faint empty bull */}
        <div className="absolute inset-0 bg-white/10" />
        {/* cyan fill rising through the bull */}
        <div className="absolute inset-0 bg-primary animate-bull-fill motion-reduce:animate-none" />
        {/* shine effect */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/80 to-transparent animate-bull-shine motion-reduce:animate-none" />
      </div>
      <p className="text-sm text-muted-foreground">Loading…</p>
    </div>
  );
}
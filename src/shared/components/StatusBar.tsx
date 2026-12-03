import { Wifi } from 'lucide-react'

export function StatusBar() {
  return (
    <div className="relative z-20 hidden h-11 shrink-0 items-center justify-between px-7 pt-2 text-[13px] font-semibold tracking-tight text-foreground select-none xl:flex">
      <span>9:41</span>

      {/* Dynamic Island Pill */}
      <div
        aria-hidden="true"
        className="absolute top-2.5 left-1/2 flex h-[28px] w-[104px] -translate-x-1/2 items-center justify-end rounded-full bg-[#111111] px-2.5 shadow-inner"
      >
        <span className="size-2.5 rounded-full bg-[#1C2331] ring-1 ring-white/10" />
      </div>

      {/* Signal, Wifi, Battery */}
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[1.5px]" aria-hidden="true">
          <span className="h-1.5 w-[2.5px] rounded-full bg-foreground" />
          <span className="h-2 w-[2.5px] rounded-full bg-foreground" />
          <span className="h-2.5 w-[2.5px] rounded-full bg-foreground" />
          <span className="h-3 w-[2.5px] rounded-full bg-foreground" />
        </div>
        <Wifi className="size-3.5 stroke-[2.4]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="flex h-[11px] w-[21px] items-center rounded-[3.5px] border border-foreground/80 p-[1.5px]"
        >
          <div className="h-full w-full rounded-[1.5px] bg-foreground" />
        </div>
      </div>
    </div>
  )
}

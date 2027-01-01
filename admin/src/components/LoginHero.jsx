import { MapPin, Eye, Sparkles, Check } from "lucide-react"

export default function LoginHero() {
  return (
    <div className="relative hidden flex-col justify-between overflow-hidden rounded-r-3xl bg-brand p-8 text-white lg:flex">
      {/* decorative circles */}
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-soft" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-deep" />

      {/* logo */}
      <div className="relative flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint">
          <MapPin size={18} className="text-brand" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Badulla MC</p>
          <p className="text-[10px] text-white/80">Issue reporting admin</p>
        </div>
      </div>
      
      {/* headline */}
      <div className="absolute inset-0 flex flex-col items-left ml-10 mt-20 justify-center">
        <h2 className="text-4xl font-bold leading-tight">Fix public problems faster.</h2>
        <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/80">
          Citizens report with a photo and GPS. AI checks each report, so you only review the unclear ones.
        </p>
      </div>
    </div>
  )
}
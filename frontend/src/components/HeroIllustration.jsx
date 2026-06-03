export default function HeroIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto" aria-hidden="true">
      {/* Soft glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#1B3FE4]/30 via-[#00C2FF]/20 to-transparent blur-3xl animate-pulse-glow" />

      {/* Central dashboard card */}
      <div className="absolute inset-[10%] rounded-2xl border border-white/15 bg-gradient-to-br from-[#0D1B4B] to-[#0A0F2C] shadow-2xl overflow-hidden animate-float-slow">
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#00C2FF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="ml-3 font-mono text-[10px] text-white/60">search-in.dashboard</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex gap-2">
            <div className="h-12 flex-1 rounded-md bg-gradient-to-br from-[#1B3FE4]/40 to-[#1B3FE4]/10 border border-[#1B3FE4]/30 flex items-center justify-center font-mono text-[10px] text-[#00C2FF]">
              Uptime 99.98%
            </div>
            <div className="h-12 flex-1 rounded-md bg-gradient-to-br from-[#00C2FF]/30 to-[#00C2FF]/5 border border-[#00C2FF]/30 flex items-center justify-center font-mono text-[10px] text-[#00C2FF]">
              AMC Active
            </div>
          </div>
          <div className="h-24 rounded-md border border-white/10 bg-[#0A0F2C] p-3 flex items-end gap-1.5">
            {[40, 65, 50, 80, 60, 90, 75, 95, 70, 85].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-[#1B3FE4] to-[#00C2FF]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-8 rounded-md bg-white/5 border border-white/10" />
            <div className="h-8 rounded-md bg-white/5 border border-white/10" />
            <div className="h-8 rounded-md bg-[#FF6B2B]/20 border border-[#FF6B2B]/40" />
          </div>
        </div>
      </div>

      {/* Floating tech badges */}
      {[
        { label: "React", style: "top-[2%] left-[6%]", color: "#00C2FF" },
        { label: "Node.js", style: "top-[10%] right-[2%]", color: "#FF6B2B" },
        { label: "Flutter", style: "bottom-[14%] left-[-2%]", color: "#1B3FE4" },
        { label: "AWS", style: "bottom-[2%] right-[10%]", color: "#FF6B2B" },
        { label: "Python", style: "top-[46%] right-[-4%]", color: "#00C2FF" },
      ].map((b, i) => (
        <div
          key={b.label}
          className={`absolute ${b.style} px-3 py-1.5 rounded-full border bg-[#0D1B4B]/90 backdrop-blur font-mono text-[11px] shadow-lg animate-float-slow`}
          style={{
            color: b.color,
            borderColor: `${b.color}55`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          {b.label}
        </div>
      ))}
    </div>
  );
}

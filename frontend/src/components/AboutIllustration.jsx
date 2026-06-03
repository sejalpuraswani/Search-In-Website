export default function AboutIllustration() {
  return (
    <div className="relative w-full max-w-[460px] mx-auto aspect-square" aria-hidden="true">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#1B3FE4]/15 via-[#00C2FF]/10 to-transparent blur-2xl" />
      <div className="absolute inset-[6%] rounded-2xl border border-[#E2E8F0] bg-white shadow-xl overflow-hidden">
        <div className="grid grid-cols-3 gap-2 p-4 h-full">
          {[...Array(9)].map((_, i) => {
            const palette = ["#1B3FE4", "#00C2FF", "#FF6B2B", "#0D1B4B"];
            const c = palette[i % palette.length];
            return (
              <div
                key={i}
                className="rounded-lg flex items-center justify-center font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: `${c}15`,
                  color: c,
                  border: `1px solid ${c}30`,
                }}
              >
                {["UI", "API", "DB", "CI", "QA", "AMC", "Cloud", "Auth", "AI"][i]}
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 px-4 py-3 rounded-xl bg-[#0D1B4B] text-white shadow-2xl">
        <div className="text-2xl font-display font-bold text-[#00C2FF]">5+</div>
        <div className="text-xs text-white/70">Years Experience</div>
      </div>
      <div className="absolute -top-3 -left-3 px-4 py-3 rounded-xl bg-[#FF6B2B] text-white shadow-2xl">
        <div className="text-2xl font-display font-bold">50+</div>
        <div className="text-xs text-white/90">Projects Delivered</div>
      </div>
    </div>
  );
}

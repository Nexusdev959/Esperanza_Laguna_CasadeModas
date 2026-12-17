"use client";

export function PanelSidebarWeave({ isDark }: { isDark: boolean }) {
  return (
    <>
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true">
        <defs>
          <pattern id="sidebarClothWeave" width="16" height="16" patternUnits="userSpaceOnUse">
            {isDark ? (
              <>
                <path d="M0 8 L8 0 M8 16 L16 8 M0 0 L16 16" stroke="#d4af37" strokeWidth="0.8" opacity="0.05" />
                <circle cx="8" cy="8" r="0.8" fill="#2ec4a6" opacity="0.08" />
              </>
            ) : (
              <>
                <path d="M0 8 L8 0 M8 16 L16 8 M0 0 L16 16" stroke="#8c7335" strokeWidth="0.8" opacity="0.07" />
                <circle cx="8" cy="8" r="0.8" fill="#1b7a67" opacity="0.09" />
              </>
            )}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sidebarClothWeave)" />
      </svg>

      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(46,196,166,0.12) 0%, transparent 65%), linear-gradient(90deg, rgba(6,10,8,0.95) 0%, rgba(9,15,13,0.98) 85%, rgba(4,7,6,1) 100%)"
            : "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(46,196,166,0.15) 0%, transparent 70%), linear-gradient(90deg, #fbfcfb 0%, #f4f6f5 85%, #e9ecea 100%)",
        }}
      />

      <div
        className={`absolute top-0 right-0 bottom-0 w-5 translate-x-full pointer-events-none z-10 transition-opacity ${
          isDark
            ? "bg-gradient-to-r from-black/55 via-black/15 to-transparent"
            : "bg-gradient-to-r from-stone-900/15 via-stone-900/5 to-transparent"
        }`}
      />

      <div className="absolute top-0 right-0 bottom-0 w-[4px] pointer-events-none z-20 flex flex-col items-center">
        <div
          className={`w-[1px] h-full ${
            isDark
              ? "bg-gradient-to-b from-[#2ec4a6]/30 via-[#d4af37]/45 to-[#2ec4a6]/20"
              : "bg-gradient-to-b from-[#2ec4a6]/50 via-[#b38f39]/50 to-[#2ec4a6]/30"
          }`}
        />
        <div
          className={`absolute right-[3px] top-0 bottom-0 border-r border-dashed ${
            isDark ? "border-[#d4af37]/35 [stroke-dasharray:4_4]" : "border-[#96762c]/40 [stroke-dasharray:4_4]"
          }`}
        />
      </div>
    </>
  );
}

import * as React from "react";

export default function StufeMark({ size = 36, maskable = false, prefix="stufe" }) {
  const rim = 100 / size;
  const inset = Math.max(1.4, rim);
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
      viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={prefix+"-tile"} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#224885" />
          <stop offset="1" stopColor="#152E59" />
        </linearGradient>
        <filter id={prefix+"-shadow"} x="-20%" y="-20%" width="140%" height="150%"
          colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="1.1" stdDeviation="1.1" floodColor="#06132C" floodOpacity=".36" />
        </filter>
      </defs>
      <rect width="100" height="100" rx={maskable ? 0 : 23} fill={"url(#"+prefix+"-tile)"} />
      {!maskable && (
        <rect x={inset} y={inset} width={100 - 2 * inset} height={100 - 2 * inset}
          rx={23 - inset} fill="none" stroke="white" strokeOpacity=".14" strokeWidth={rim} />
      )}
      <g transform={maskable ? "translate(9 9) scale(.82)" : undefined} filter={"url(#"+prefix+"-shadow)"}>
        <path fill="#F7F5F0" d="
          M19 73 H29 Q31 73 31 71 V61 Q31 59 33 59
          H43 Q45 59 45 57 V47 Q45 45 47 45
          H57 Q59 45 59 43 V33 Q59 31 61 31
          H81 Q83 31 83 33 V39 Q83 41 81 41
          H71 Q69 41 69 43 V53 Q69 55 67 55
          H57 Q55 55 55 57 V67 Q55 69 53 69
          H43 Q41 69 41 71 V81 Q41 83 39 83
          H19 Q17 83 17 81 V75 Q17 73 19 73 Z" />
        <circle cx="71" cy="21.75" r="4.75" fill="#D64527" />
      </g>
    </svg>
  );
}

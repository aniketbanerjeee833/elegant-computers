// export function Logo({ size = 40, withWordmark = true, theme = "dark", className = "" }) {
//   return (
//     <span className={`inline-flex items-center gap-3 ${className}`}>
//       <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
//         <defs>
//           <linearGradient id="ec-grad" x1="0" y1="0" x2="1" y2="1">
//             <stop offset="0" stopColor="#00F0FF" />
//             <stop offset="1" stopColor="#0066FF" />
//           </linearGradient>
//         </defs>
//         <rect x="4" y="4" width="56" height="56" rx="14" fill="#0E131F" stroke="rgba(0,240,255,0.4)" strokeWidth="2" />
//         <path
//           d="M24 18 H44 M24 32 H38 M24 46 H44 M24 18 V46"
//           stroke="url(#ec-grad)"
//           strokeWidth="6"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//         <circle cx="47" cy="18" r="3.4" fill="#00F0FF" />
//         <circle cx="41" cy="32" r="3.4" fill="#00F0FF" />
//         <circle cx="47" cy="46" r="3.4" fill="#00F0FF" />
//       </svg>
//       {withWordmark && (
//         <span className="flex flex-col leading-none">
//           <span
//             className={`font-display text-[15px] font-bold tracking-tight ${
//               theme === "dark" ? "text-white" : "text-ink"
//             }`}
//           >
//             ELEGANT
//           </span>
//           <span className="mt-1 font-mono text-[9px] font-semibold tracking-wider2 text-electric">
//             COMPUTERS
//           </span>
//         </span>
//       )}
//     </span>
//   );
// }

// export default Logo;

import Image from "next/image";

export function Logo({
  size = 56,
  withWordmark = true,
  theme = "dark",
  className = "",
}) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/logo/logo.png"
        alt="Elegant Computers"
        width={size}
        height={size}
        priority
        className="shrink-0 object-contain"
      />
    </span>
  );
}

export default Logo;

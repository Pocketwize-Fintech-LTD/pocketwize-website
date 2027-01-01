import { QR_PATH, QR_SIZE } from "./qr-path";

/**
 * Big scan-to-download code (opens /download: iPhone -> App Store, Android -> Google Play).
 * The code itself always sits on white so every phone camera reads it, in light or dark mode.
 */
export default function DownloadQR({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center rounded-[32px] border border-line bg-paper p-6 text-center shadow-[0_30px_60px_-30px_rgba(11,15,25,0.35)] sm:p-8 ${className}`}
    >
      <div className="rounded-[22px] bg-white p-4 sm:p-5">
        <svg
          viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
          className="aspect-square w-[220px] text-[#0b0f19] sm:w-[260px] lg:w-[280px]"
          shapeRendering="crispEdges"
          role="img"
          aria-label="QR code to download Pocketwize"
        >
          <path d={QR_PATH} fill="currentColor" />
        </svg>
      </div>
      <p className="mt-6 text-[20px] font-semibold text-ink">Scan to download</p>
      <p className="mt-1.5 max-w-[16rem] text-[14.5px] leading-[1.55] text-mute">
        Point your phone camera at the code to get Pocketwize.
      </p>
    </div>
  );
}

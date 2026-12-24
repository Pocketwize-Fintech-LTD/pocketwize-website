import Image from "next/image";
import { IPhone } from "./PhoneScreens";
import { QR_PATH, QR_SIZE } from "./qr-path";
import logoMark from "../../public/logo-mark.png";

/** Phone for the download section: scan the code to get the app (opens /download). */
export default function DownloadPhone({ className = "" }: { className?: string }) {
  return (
    <IPhone className={className} statusBg="#14274d" mode="dark">
      <div className="flex h-full flex-col items-center bg-[radial-gradient(120%_70%_at_50%_0%,#2a5fd6_0%,#14274d_60%)] px-6 pt-10 pb-8 text-center text-white">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-[18px] bg-white shadow-lg">
          <Image src={logoMark} alt="" aria-hidden sizes="40px" className="h-9 w-9" />
        </span>
        <p className="mt-4 text-[20px] font-semibold tracking-tight">Pocketwize</p>
        <p className="mt-1 text-[12.5px] leading-snug text-white/70">Your money, explained.</p>

        <div className="mt-auto w-full rounded-[22px] bg-white p-4 text-[#0b0f19] shadow-xl">
          <svg
            viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`}
            className="mx-auto aspect-square w-full"
            shapeRendering="crispEdges"
            role="img"
            aria-label="QR code to download Pocketwize"
          >
            <path d={QR_PATH} fill="currentColor" />
          </svg>
          <p className="mt-3 text-[13px] font-semibold">Scan to download</p>
          <p className="mt-0.5 text-[11.5px] text-[#5b6275]">App Store and Google Play</p>
        </div>
      </div>
    </IPhone>
  );
}

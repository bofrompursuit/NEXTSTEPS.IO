import Image from "next/image";
import venmoQr from "../../public/venmo-qr.png";

const VENMO = "https://venmo.com/u/beau_moldenhauer";

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`site-footer pill rim-mint mt-8 flex flex-col items-center gap-4 p-4 text-center sm:flex-row sm:gap-5 sm:text-left ${className}`}>
      <a href={VENMO} target="_blank" rel="noreferrer" className="shrink-0 rounded-xl" aria-label="Donate on Venmo to @beau_moldenhauer (opens Venmo)">
        <Image src={venmoQr} alt="QR code for Venmo @beau_moldenhauer" width={88} height={88} className="h-22 w-22 rounded-lg bg-white p-1 [image-rendering:pixelated]" />
      </a>
      <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
        <p className="font-semibold">
          Donate to my SMB &amp; my future apps through Venmo:{" "}
          <a href={VENMO} target="_blank" rel="noreferrer" className="font-bold text-blue underline-offset-2 hover:underline">
            @beau_moldenhauer
          </a>
        </p>
        <p className="text-ink-soft">
          Built by{" "}
          <a
            href="https://bob2bsolutionsarchitect.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center font-bold text-ink underline underline-offset-2 sm:min-h-0"
          >
            BO&rsquo;s B2B Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}

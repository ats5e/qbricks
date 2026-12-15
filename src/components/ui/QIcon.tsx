import Image from "next/image";

export function QIcon({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Image
        src="/assets/QBricks-icon.png"
        alt="QBricks"
        fill
        sizes="64px"
        className="object-contain"
        priority
      />
    </span>
  );
}

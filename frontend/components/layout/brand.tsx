import Link from "next/link";
import Image from "next/image";

import driveOpsLogo from "@/public/driveops-logo.png";

export function Brand() {
  return (
    <Link
      href="/dashboard"
      className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      aria-label="DriveOps — ir para visão geral"
    >
      <Image
        src={driveOpsLogo}
        alt="Símbolo do DriveOps"
        width={48}
        height={48}
        className="size-12 shrink-0 object-contain object-center"
        priority
      />
      <span>
        <span className="block text-xl font-bold tracking-tight text-white">
          DriveOps
        </span>
        <span className="mt-1 block text-[10px] font-medium tracking-[0.06em] text-sidebar-muted uppercase">
          Operações inteligentes
        </span>
      </span>
    </Link>
  );
}

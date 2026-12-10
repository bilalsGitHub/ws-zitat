import Image from "next/image";

/** Seitenkopf mit dem W&S-Logo. */
export default function Header() {
  return (
    <header className="px-6 pt-6 md:px-12">
      <Image src="/images/ws-logo.svg" alt="W&S Logo" width={101} height={66} loading="eager" />
    </header>
  );
}

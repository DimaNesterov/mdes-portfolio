import Image from "next/image";
import FloatingIconsCanvas from "@/components/FloatingIconsCanvas";

const PROJECTS = [
  {
    id: "bloomtime",
    slug: "bloomtime",
    label: "BloomTime",
    iconUrl: "/icons/bloomtime.png",
    x: 0.5 * 1440,
    y: 0.22 * 900,
    size: 70,
  },
  {
    id: "tca",
    slug: "tca-detector",
    label: "TCA Detector",
    iconUrl: "/icons/tca.png",
    x: 0.5 * 1440,
    y: 0.66 * 900,
    size: 60,
  },
  {
    id: "about",
    slug: "about",
    label: "About Me",
    iconUrl: null,
    labelSize: 28,
    textBoxScale: 1.4,
  },
  {
    id: "contact",
    slug: "contact",
    label: "Contact",
    iconUrl: null,
    labelSize: 28,
    textBoxScale: 1.4,
  },
];

export default function Home() {
  return (
    <main className="min-h-dvh bg-white text-black">
      {" "}
      {/* dvh for mobile chrome */}
      <header className="px-6 pt-14 text-center">
        <Image
          src="/logo.svg"
          alt="Dima Nesterov — personal mark"
          width={950}
          height={300}
          priority
          className="mx-auto h-auto w-64 sm:w-80 md:w-[600px] lg:w-[950px]"
          sizes="(max-width: 640px) 16rem, (max-width: 768px) 20rem, (max-width: 1024px) 600px, 950px"
        />
        <p className="mt-6 md:mt-8 text-neutral-600 text-base sm:text-lg md:text-2xl leading-relaxed max-w-[75ch] md:max-w-[85ch] lg:max-w-[95ch] mx-auto px-2">
          Designing at the intersection of technology, creativity, and human
          experience
        </p>
      </header>
      <section className="px-0 sm:px-2 md:px-6 mt-4 md:mt-6">
        <FloatingIconsCanvas projects={PROJECTS} />
      </section>
      <footer className="px-6 py-10 text-xs text-neutral-500 text-center">
        © {new Date().getFullYear()} Dima Nesterov
      </footer>
    </main>
  );
}

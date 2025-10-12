import Image from "next/image";
import FloatingIconsCanvas from "@/components/FloatingIconsCanvas";

const PROJECTS = [
  {
    id: "bloomtime",
    slug: "bloomtime",
    label: "BloomTime",
    iconUrl: "/icons/bloomtime.svg",
    x: 550,
    y: 650,
    size: 100, // custom radius
  },
  {
    id: "tca",
    slug: "tca-detector",
    label: "TCA Detector",
    iconUrl: "/icons/tca.png",
    x: 800,
    y: 300,
    size: 60, // custom radius
  },
  {
    id: "about",
    slug: "about",
    label: "About Me",
    iconUrl: null, // no icon image, will render as text
    labelSize: 28, // 👈 font size (default is 22)
    textBoxScale: 1.4, // 👈 clickable area multiplier
  },
  {
    id: "contact",
    slug: "contact",
    label: "Contact",
    iconUrl: null,
    labelSize: 28, // 👈 font size (default is 22)
    textBoxScale: 1.4, // 👈 clickable area multiplier
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <header className="px-6 pt-14 text-center">
        {/* Logo image instead of text */}
        <Image
          src="/logo.svg" // place your logo in /public/logo.png
          alt="Dima Nesterov logo"
          width={700} // adjust to desired size
          height={300} // keep proportions
          priority // ensures fast loading
          className="mx-auto h-auto w-72 md:w-[600px] lg:w-[950px]"
        />

        <p className="mt-8 text-neutral-600 text-xl md:text-2xl leading-relaxed max-w-[1600px] mx-auto">
          Designing at the intersection of technology, creativity, and human
          experience
        </p>
      </header>

      <section className="px-6 mt-6">
        <FloatingIconsCanvas projects={PROJECTS} />
      </section>

      <footer className="px-6 py-10 text-xs text-neutral-500 text-center">
        © {new Date().getFullYear()} Dima Nesterov
      </footer>
    </main>
  );
}

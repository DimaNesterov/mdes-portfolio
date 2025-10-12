import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Global Header (logo + link to homepage) */}
      <header className="px-6 pt-10 text-center">
        <Link href="/" passHref>
          <Image
            src="/logo.svg"
            alt="Dima Nesterov logo"
            width={700}
            height={300}
            priority
            className="mx-auto h-auto w-72 md:w-[150px] lg:w-[400px] hover:opacity-80 transition-opacity duration-200"
          />
        </Link>
      </header>

      {/* Intro Section — Photo + Text */}
      <section className="w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24 mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* LEFT: Photo */}
        <div className="flex justify-center md:justify-start">
          <Image
            src="/about/dima.png" // 📸 place your portrait here
            alt="Dima Nesterov portrait"
            width={3378}
            height={2604}
            quality={60}
            priority
            className="h-auto w-full max-w-[700px] rounded-2xl object-cover"
          />
        </div>

        {/* RIGHT: Intro */}
        <div className="flex flex-col justify-center text-left">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Hello — I'm Dima
          </h1>
          <p className="text-neutral-700 text-xl md:text-2xl leading-relaxed">
            <span className="font-bold">I create things.</span> I design at the
            intersection of technology, creativity, and human experience. I
            explore emerging technologies, experiment with new visualization
            methods, and build UI/UX concepts, product designs, and physical
            prototypes – the kind of creative objects that (sometimes) actually
            work. I’m also not too bad at marketing, photography, and graphic
            design.
          </p>
        </div>
      </section>

      {/* Education Section */}
      <section className="mt-32 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl md:text-5xl font-semibold mb-8 text-left">
          Education
        </h2>
        <ul className="text-neutral-700 text-xl md:text-2xl leading-relaxed space-y-4">
          <li>
            <span className="font-semibold">
              Post Graduate Program in User Experience Design
            </span>{" "}
            — The University of Texas at Austin, USA (2025-2026 expected)
          </li>
          <li>
            <span className="font-semibold">
              B.Sc. Sales Engineering & Product Management
            </span>{" "}
            — Ruhr University Bochum, Germany (2021-2025)
          </li>
        </ul>
      </section>

      {/* Work Experience Section */}
      <section className="mt-32 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl md:text-5xl font-semibold mb-8 text-left">
          Work Experience
        </h2>
        <ul className="text-neutral-700 text-xl md:text-2xl leading-relaxed space-y-4">
          <li>
            <span className="font-semibold">Marketing Lead DACH & Global</span>{" "}
            — ETAP Software (Schneider Electric Group) (2025-Present)
          </li>
          <li>
            Responsible for shaping brand identity, leading digital marketing
            initiatives, and managing product communication for engineering
            software solutions globally, with a primary focus on Germany,
            Switzerland, and Austria. My work spans cross-channel strategy –
            from brand storytelling and campaign management to website design,
            content development, and SEO optimization – ensuring a consistent
            and impactful digital presence. Additionally, I oversee marketing
            data analytics and CRM systems to enable data-driven decisions and
            improve campaign performance.
          </li>
          <li>
            <span className="font-semibold">
              Product Management Intern – Visual & Content Design for Offer
              Marketing
            </span>{" "}
            — Schneider Electric (2023-2025)
          </li>
          <li>
            Supported the product management and marketing teams by creating
            digital and visual content for software and hardware offers. Worked
            on translating complex technical products into clear, engaging
            narratives through visuals, copy, and campaign materials.
            Collaborated with cross-functional teams to align product
            communication with brand identity and market strategy.
          </li>
        </ul>
      </section>

      {/* CTA: Download CV */}
      <section className="mt-24 text-center">
        <Link
          href="/about/Dima_Nesterov_CV.pdf"
          download="Dima_Nesterov_CV.pdf"
          className="inline-block px-10 py-4 bg-black text-white text-xl font-medium rounded-full hover:bg-neutral-800 transition-colors duration-200"
        >
          Download CV
        </Link>
      </section>

      {/* Links Section */}
      <section className="mt-24 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24 text-center">
        <div className="flex flex-col md:flex-row justify-center gap-6 text-xl md:text-2xl text-neutral-700">
          <Link
            href="https://www.linkedin.com/in/itsmadebydima/"
            target="_blank"
            className="hover:text-black transition-colors duration-200"
          >
            LinkedIn
          </Link>
          <Link
            href="https://www.instagram.com/itsmadebydima/"
            target="_blank"
            className="hover:text-black transition-colors duration-200"
          >
            Instagram
          </Link>
          <Link
            href="mailto:itsmadebydima@gmail.com"
            className="hover:text-black transition-colors duration-200"
          >
            itsmadebydima@gmail.com
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-16 text-xs text-neutral-500 text-center mt-24">
        <div className="mb-10">
          <Link href="/" passHref>
            <Image
              src="/logo.svg"
              alt="Dima Nesterov logo"
              width={700}
              height={300}
              priority
              className="mx-auto h-auto w-72 md:w-[150px] lg:w-[400px] hover:opacity-80 transition-opacity duration-200"
            />
          </Link>
        </div>
        <p>© {new Date().getFullYear()} Dima Nesterov</p>
      </footer>
    </main>
  );
}

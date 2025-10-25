import Link from "next/link";
import Image from "next/image";

export default function BloomTimePage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Global Header (logo + tagline) */}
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

      {/* Project Header */}
      <header className="px-6 pt-20 max-w-[1600px] mx-auto">
        {/* Title */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-center">
          Bloom Time
        </h1>

        {/* Description — left aligned */}
        <p className="text-neutral-600 mt-8 text-xl md:text-2xl leading-relaxed text-left">
          AR-based mindfulness app that visualizes screen-time as the health of
          a digital flower, using AR grounding exercises to help users reconnect
          with the present.
        </p>

        {/* Role + Duration row — centered */}
        <div className="flex flex-col md:flex-row justify-center md:gap-8 text-neutral-600 mt-12 text-sm md:text-base text-center">
          <p>
            <span className="font-semibold">Role:</span> Independent Project
          </p>
          <p>
            <span className="font-semibold">Project Duration:</span> 06/2025 –
            07/2025
          </p>
        </div>

        {/* Tags — centered */}
        <p className="text-neutral-600 mt-3 text-sm md:text-base text-center">
          #AR · #UX/UI · #DigitalWellbeing · #InteractionDesign
        </p>
      </header>

      {/* Hero image */}
      <section className="mt-10 flex justify-center">
        <Image
          src="/projects/bloomtime/bloomtime.png"
          alt="BloomTime project visual"
          width={900}
          height={600}
          className="h-auto w-[400px] md:w-[600px] lg:w-[800px]"
          priority
        />
      </section>

      {/* Body text */}
      <section className="mt-16 space-y-16 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24">
        <div>
          <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-left">
            Motivation
          </h2>
          <p className="text-neutral-700 text-xl md:text-2xl leading-relaxed text-left">
            Excessive phone use and doomscrolling have become common patterns,
            especially among younger generations, often leading to anxiety,
            distraction, and a reduced sense of presence in daily life. Existing
            solutions, such as app blockers or gamified timers, focus mainly on
            restriction, but rarely teach healthier habits or support long-term
            change in a gentle, meaningful way. Bloom Time was created to
            explore a psychology-based, mindful approach to digital wellbeing –
            one that encourages awareness and reflection instead of relying on
            simple limitations.
          </p>
        </div>

        {/* Research & Insights — two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* LEFT = text (limited width) */}
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-left">
              Research & Insights
            </h2>
            <p className="text-neutral-700 text-xl md:text-2xl leading-relaxed text-left md:max-w-[48ch]">
              In exploring solutions, I focused on psychological and
              neuroscientific research around attention regulation and nature
              connectedness. Across several studies, a recurring theme emerges:
              directing attention outward – toward particular objects and the
              surrounding environment – helps reduce mind-wandering and anxiety.
              This principle became the foundation for BloomTime’s AR grounding
              exercises. Here, AR serves as a bridge between the virtual world
              of the smartphone and the physical world, asking users to place a
              digital flower and then direct their attention to real objects
              around it. In this way, the interaction functions as a brief
              mindfulness exercise that can ease anxiety and support focus.
            </p>
          </div>

          {/* RIGHT = image */}
          <div className="order-1 md:order-2 flex md:justify-end">
            <Image
              src="/projects/bloomtime/flower.png"
              alt="Research insights visual"
              width={4167}
              height={4167}
              priority
              className="h-auto w-full max-w-[700px]"
            />
          </div>
        </div>
        {/* List of refernces */}
        <div className="flex justify-center">
          <ul className="list-disc list-inside text-neutral-700 text-xl md:text-2xl leading-relaxed text-left space-y-6 max-w-[900px]">
            <li>
              <span className="font-semibold">
                Kajimura et al., 2020 – Focused Attention Meditation Changes
                Boundary and Sensory Processing
              </span>
              <div>
                “Focused attention meditation improves cognitive function,
                changing how attention and perception are regulated.”
              </div>
            </li>
            <li>
              <span className="font-semibold">
                Sparby et al., 2024 – The phenomenology of attentional control
              </span>
              <div>
                “The ability to direct attention toward different objects is
                typically experienced as a fundamental indicator of attentional
                freedom. One can control what one attends to and directing
                attention is a relatively simple task. In contrast, sustaining
                attention on a chosen object proves to be difficult as
                mind-wandering seems to be inevitable.”
              </div>
            </li>
            <li>
              <span className="font-semibold">
                Syiem et al., 2024 – Addressing attentional issues in augmented
                reality with adaptive agents
              </span>
              <div>
                “Recent work on augmented reality (AR) has explored the use of
                adaptive agents to overcome attentional issues that negatively
                impact task performance.”
              </div>
            </li>
          </ul>
        </div>
        <div className="mb-0">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-left">
            Concept
          </h2>
          <p className="text-neutral-700 text-xl md:text-2xl leading-relaxed text-left mb-0">
            BloomTime translates daily screen-time data into the life of a
            digital flower, whose condition reflects the user’s phone habits:
            blooming, wilting, or withered. The app can be used simply as a
            screen-time tracker with an engaging interface, where the flower
            visually mirrors time spent on the phone. The full experience,
            however, unfolds in AR: users place the flower in their physical
            space and are guided to notice surrounding objects, breathe, and
            briefly reorient their attention. The ritual is accompanied by
            ambient music and mindful instructions. Rather than relying on
            restrictions or blocking, BloomTime reframes digital wellbeing as an
            act of care – a small, mindful practice that bridges virtual
            behavior with real-world awareness.
          </p>
        </div>

        {/* Three images in a row, bottom-aligned */}
        <section className="mt-0 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24">
          {/* Grid: 1 col on phones, 2 cols on md, ALWAYS 3 cols on lg+ (shrinks to fit) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-end">
            <Image
              src="/projects/bloomtime/img1.png"
              alt="BloomTime visual 1"
              width={1500}
              height={1500}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 600px"
              priority
            />
            <Image
              src="/projects/bloomtime/img2.png"
              alt="BloomTime visual 2"
              width={1500}
              height={1500}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 600px"
              priority
            />
            <Image
              src="/projects/bloomtime/img3.png"
              alt="BloomTime visual 3"
              width={1500}
              height={1872}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 600px"
              priority
            />
          </div>
        </section>
        <section className="mt-32 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24">
          <h2 className="text-4xl md:text-5xl font-semibold mb-20 text-center">
            Interaction Flow
          </h2>
          <div className="flex justify-center">
            <Image
              src="/projects/bloomtime/img4.png"
              alt="Interaction Flow diagram"
              width={7001}
              height={2381}
              className="h-auto w-full max-w-[1600px] mb-24" // 👈 adds space below image
              priority
            />
          </div>
        </section>
        <div>
          <h2 className="text-4xl md:text-5xl font-semibold mb-20 text-center">
            Result
          </h2>

          {/* WRAPPER so we can overlay the arrow */}
          <div className="relative">
            {/* CONTENT */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* LEFT: image */}
              <div className="flex justify-center">
                <Image
                  src="/projects/bloomtime/img5.png"
                  alt="Process photo"
                  width={572}
                  height={1029}
                  className="h-auto w-full max-w-[550px]"
                  priority
                />
              </div>

              {/* RIGHT: video */}
              <div className="flex justify-center">
                <video
                  src="/projects/bloomtime/bloomtime_1.mp4"
                  width={886}
                  height={1920}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full max-w-[440px] h-auto bg-black"
                />
              </div>
            </div>

            {/* OVERLAY ARROW — fine-tune here */}
            <Image
              src="/projects/bloomtime/arrow.png"
              alt="Flow arrow"
              width={1547}
              height={998}
              priority
              className="pointer-events-none absolute z-20 hidden [@media(min-width:1246px)]:block
             w-[320px] md:w-[480px]" // ← arrow size
              style={{
                left: "46%", // ← horizontal position (% of wrapper)
                top: "36%", // ← vertical position
                transform: "translate(-50%, -50%)", // ← anchor from center of arrow image
              }}
            />
          </div>
        </div>
        {/* Video Section with creative UI keywords */}
        <section className="relative px-6 mt-24 flex justify-center items-center min-h-[700px]">
          {/* Keywords randomly placed around the video */}
          <span className="absolute text-lg md:text-2xl font-semibold text-neutral-900 opacity-100 top-45 left-40 rotate-[-8deg] hidden [@media(min-width:1530px)]:block">
            Liquid glass inspired
          </span>
          <span className="absolute text-xl md:text-3xl font-semibold text-neutral-900 opacity-100 top-85 right-50 rotate-[10deg] hidden [@media(min-width:1530px)]:block">
            Minimalistic
          </span>
          <span className="absolute text-lg md:text-3xl font-semibold text-neutral-900 opacity-100 bottom-40 left-20 rotate-[5deg] hidden [@media(min-width:1530px)]:block">
            Digital calmness
          </span>
          <span className="absolute text-lg md:text-3xl font-semibold text-neutral-900 opacity-100 top-[50%] left-[8%] rotate-[12deg] hidden [@media(min-width:1530px)]:block">
            Accessible
          </span>
          <span className="absolute text-lg md:text-3xl font-semibold text-neutral-900 opacity-100 bottom-[25%] right-[8%] rotate-[-6deg] hidden [@media(min-width:1530px)]:block">
            Mindful interaction
          </span>

          {/* Center video */}
          <video
            src="/projects/bloomtime/bloomtime_ui.mp4"
            width={900}
            height={600}
            controls
            playsInline
            preload="metadata"
            className="rounded-xl shadow-none w-full max-w-[500px] h-auto z-10"
          />
        </section>
        {/* UI Gallery Section */}
        <section className="px-6 mt-20 flex flex-wrap justify-center gap-6">
          {["ui11", "ui12", "ui13", "ui14", "ui15", "ui16"].map((name) => (
            <img
              key={name}
              src={`/projects/bloomtime/${name}.png`}
              alt={`BloomTime ${name}`}
              className="rounded-lg shadow-none w-full max-w-[500px] h-auto"
            />
          ))}
        </section>
        {/* Visual Identity Section */}
        <section className="px-6 mt-24 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-16">
            Visual Identity
          </h2>

          <div className="flex flex-wrap justify-center gap-16">
            {/* Withered */}
            <div className="flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full"
                style={{ backgroundColor: "#BA5212" }}
              ></div>
              <p className="mt-4 text-lg font-medium">Withered</p>
              <p className="text-sm text-neutral-500">#BA5212</p>
            </div>

            {/* Wilting */}
            <div className="flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full"
                style={{ backgroundColor: "#BAB512" }}
              ></div>
              <p className="mt-4 text-lg font-medium">Wilting</p>
              <p className="text-sm text-neutral-500">#BAB512</p>
            </div>

            {/* Blooming */}
            <div className="flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full"
                style={{ backgroundColor: "#34BA12" }}
              ></div>
              <p className="mt-4 text-lg font-medium">Blooming</p>
              <p className="text-sm text-neutral-500">#34BA12</p>
            </div>
          </div>
        </section>
        {/* Development Process */}
        <section className="px-6 md:px-16 lg:px-32 mt-24 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-16">
            Development Process
          </h2>

          <div className="dp-wrap">
            <div className="dp-item">
              <Image
                src="/projects/bloomtime/process1.png"
                alt="BloomTime Unity prototype"
                width={1100}
                height={825}
                className="rounded-lg w-full h-auto"
                sizes="(max-width: 800px) 100vw, 800px"
                priority
              />
            </div>

            <div className="dp-item">
              <Image
                src="/projects/bloomtime/process2.png"
                alt="BloomTime Xcode integration"
                width={1100}
                height={825}
                className="rounded-lg w-full h-auto"
                sizes="(max-width: 800px) 100vw, 800px"
                priority
              />
            </div>
          </div>
        </section>
        <div>
          {/* Tools Section */}
          <div className="mt-24">
            <h2 className="text-4xl md:text-5xl font-semibold mb-8 text-center">
              Tools
            </h2>
            <p className="text-neutral-800 text-xl md:text-2xl leading-relaxed text-center">
              Unity, ARKit, Blender, Figma, Adobe Illustrator, Xcode
            </p>
          </div>
        </div>
      </section>
      {/* Future development potential */}
      <section className="mt-24 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl md:text-5xl font-semibold mb-8 text-center">
          Future development potential
        </h2>

        <ul className="list-disc text-left text-neutral-800 text-xl md:text-2xl leading-relaxed space-y-6 max-w-[1400px] mx-auto">
          <li>
            <span className="font-semibold">
              Detect & highlight surrounding real objects.
            </span>{" "}
            Use ARKit/ARFoundation plane detection for horizontal/vertical
            surfaces and render translucent, softly glowing overlays (“AR
            planes”) to guide attention for surrounding real-world objects. For
            specific objects, combine <em>Vision/Core ML</em>
            (2D recognition) or <em>ARReferenceObject</em> (3D scanned objects)
            to place anchors and outline them with subtle strokes.
          </li>

          <li>
            <span className="font-semibold">
              Connect to iPhone Screen Time (with user permission).
            </span>{" "}
            Use Apple’s Screen Time/Device Activity APIs (e.g.,{" "}
            <em>FamilyControls</em> + <em>DeviceActivity</em>) to read
            categorized usage and trigger gentle in-app feedback. Aggregate
            daily/weekly totals (on-device), then map healthy usage to flower
            states. Provide clear consent + settings, and allow opt-in
            categories (e.g., social, entertainment) instead of raw app lists
            for privacy.
          </li>

          <li>
            <span className="font-semibold">
              Integrate the Unity AR prototype into a native app.
            </span>{" "}
            Ship <em>Unity as a Library</em>: export iOS from Unity, embed the{" "}
            <em>UnityFramework</em> in an Xcode SwiftUI app, and present/dismiss
            the Unity view when starting AR sessions. Do the same on Android by
            adding the Unity Gradle module and launching the Unity activity from
            the native app.
          </li>
        </ul>
      </section>
      {/* Footer */}
      <footer className="px-6 py-16 text-xs text-neutral-500 text-center mt-24">
        {/* Footer Logo Link */}
        <div className="mb-10">
          {" "}
          {/* ← adds reliable spacing below the logo */}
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

        {/* Footer Text */}
        <p>© {new Date().getFullYear()} Dima Nesterov</p>
      </footer>
    </main>
  );
}

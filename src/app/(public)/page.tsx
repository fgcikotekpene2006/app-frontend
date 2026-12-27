import FeatureCard from "@/components/ui/feature-card";
import Link from "next/link";
import ReunionCard from "@/components/ui/reunion-card";
import {
  reunionElements,
  exploreElements,
  communityElements,
  chapterElements,
  startedElements,
} from "@/data/homepage";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <section className="border-line bg-surface relative mx-4 mt-8 flex min-h-[70vh] flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border px-4 py-24 text-center">
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,30,216,0.18),transparent_65%)]" />
          <p className="text-royal text-xs font-bold tracking-widest uppercase">
            ONE COMMUNITY· ONE LEGACY
          </p>
          <h1 className="font-heading text-ink max-w-4xl text-4xl leading-tight font-black tracking-tight sm:text-6xl lg:text-7xl">
            Welcome to FGC Ikot Ekpene &apos;06 Network
          </h1>
          <p className="text-ink-soft max-w-2xl text-base leading-8 sm:text-lg">
            Reconnecting old friends, celebrating our shared journey, and
            building a stronger community for generations to come.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/join"
              className="bg-gold text-navy rounded-full px-8 py-3.5 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:brightness-95"
            >
              Join Our Network
            </Link>
            <Link
              href="/sign-in"
              className="border-line text-ink hover:bg-surface rounded-full border px-8 py-3.5 font-semibold transition hover:-translate-y-0.5"
            >
              Already a member? Sign in
            </Link>
          </div>
        </div>
      </section>
      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-royal mb-3 text-xs font-bold tracking-widest uppercase">
            OUR COMMUNITY
          </p>
          <h2 className="font-heading text-ink-soft text-3xl font-bold sm:text-4xl">
            More than a class. A lifelong connection.
          </h2>
          <p className="text-ink-soft mx-auto mt-5 max-w-2xl leading-8">
            A place for old friends to reconnect, share experiences, support one
            another, and create new memories together.
          </p>
        </div>
      </section>
      <section className="px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {communityElements.map((element) => (
            <FeatureCard
              key={element.title}
              title={element.title}
              description={element.description}
            />
          ))}
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-royal mb-3 text-xs font-bold tracking-widest uppercase">
            OUR RECENT REUNION
          </p>

          <h2 className="font-heading text-ink-soft text-3xl font-bold sm:text-4xl">
            More than a reunion. A lasting impact.
          </h2>

          <p className="text-ink-soft mt-4 max-w-2xl leading-8">
            We came together to reconnect, give back to our community, support
            students and celebrate the bonds that make our alumni family
            special.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl items-stretch gap-6 md:grid-cols-3">
          {reunionElements.map((element) => (
            <ReunionCard
              key={element.title}
              title={element.title}
              description={element.description}
              image={element.image}
            />
          ))}
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-royal mb-3 text-xs font-bold tracking-widest uppercase">
              EXPLORE THE NETWORK
            </p>

            <h2 className="font-heading text-ink-soft text-3xl font-bold sm:text-4xl">
              Everything that keeps us connected.
            </h2>

            <p className="text-ink-soft mt-4 max-w-2xl leading-8">
              Discover the people, opportunities and activities that make our
              alumni community special.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
            {exploreElements.map((element) => (
              <FeatureCard
                key={element.title}
                title={element.title}
                description={element.description}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-royal mb-3 text-xs font-bold tracking-widest uppercase">
            OUR CHAPTERS
          </p>

          <h2 className="font-heading text-ink-soft text-3xl font-bold sm:text-4xl">
            One alumni family, wherever life takes us.
          </h2>

          <p className="text-ink-soft mt-4 max-w-2xl leading-8">
            Stay connected with fellow FGC Ikot Ekpene alumni across different
            locations and communities.
          </p>
          <div className="mx-auto mt-10 grid max-w-6xl items-start gap-6 md:grid-cols-3">
            {chapterElements.map((element) => (
              <FeatureCard
                key={element.title}
                title={element.title}
                description={element.description}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-royal mb-3 text-xs font-bold tracking-widest uppercase">
            GETTING STARTED
          </p>

          <h2 className="font-heading text-ink-soft text-3xl font-bold sm:text-4xl">
            Becoming part of the family is simple.
          </h2>

          <div className="mx-auto mt-8 grid max-w-6xl gap-6 md:grid-cols-3">
            {startedElements.map((element) => (
              <FeatureCard
                key={element.title}
                number={element.number}
                title={element.title}
                description={element.description}
              />
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/join"
              className="bg-gold text-navy inline-flex rounded-full px-8 py-3 font-semibold transition hover:brightness-95"
            >
              Request Membership
            </Link>
          </div>
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="border-line bg-surface mx-auto max-w-4xl rounded-3xl border p-8 sm:p-12">
          <p className="text-royal mb-3 text-xs font-bold tracking-widest uppercase">
            YOUR PRIVACY MATTERS
          </p>

          <h2 className="font-heading text-ink text-3xl font-bold">
            A community built on trust.
          </h2>

          <p className="text-ink-soft mt-4 leading-8">
            Our alumni network is designed to provide a trusted space for former
            classmates to connect. We value your privacy and aim to ensure that
            members&apos; information is handled responsibly.
          </p>

          <p className="text-ink-soft mt-4 leading-8">
            Access to the network is reserved for verified alumni, helping us
            maintain a safe and meaningful community.
          </p>
        </div>
      </section>
      <section className="bg-navy mx-4 my-12 rounded-3xl px-6 py-12 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Your story with us didn&apos;t end in 2006.
          </h2>

          <p className="mt-5 leading-8 text-white/80">
            Reconnect with your classmates and become part of a community that
            keeps our shared legacy alive.
          </p>

          <Link
            href="/join"
            className="bg-gold text-navy mt-8 inline-flex rounded-full px-8 py-3 font-semibold transition hover:brightness-95"
          >
            Become a Member
          </Link>
        </div>
      </section>
    </div>
  );
}

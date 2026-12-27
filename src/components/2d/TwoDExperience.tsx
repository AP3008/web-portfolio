"use client";

import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/lib/constants";
import { useTypingEffect } from "@/lib/useTypingEffect";
import { PersonalSocialLinks } from "@/components/PersonalSocialLinks";
import { TwoDLayout } from "./TwoDLayout";
import { InfoBar } from "./InfoBar";
import { InfoSection } from "./InfoSection";
import { HomeSections } from "./home-sections/HomeSections";
import { greeting, role, subject, university, employer } from "@/content/profile";

const TYPING_SPEED_MS = 80;

export function TwoDExperience() {
  const displayed = useTypingEffect(greeting, TYPING_SPEED_MS);

  return (
    <TwoDLayout backHref={ROUTES.HOME}>
      {/* Hero Section */}
      <section className="flex min-h-screen items-center justify-center px-4 pt-24 pb-14 sm:px-8 md:px-16 lg:px-24">
        <div className="flex w-full max-w-5xl flex-col items-center gap-8 md:flex-row md:gap-16">
          {/* Left — title & blurb */}
          <div className="flex flex-1 flex-col gap-6 text-left">
            <h1
              className="text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ color: "var(--rp-text)" }}
            >
              <span className="[@media(scripting:enabled)]:sr-only">{greeting}</span>
              <span aria-hidden="true">{displayed}</span>
              <span
                className="inline-block w-0.75 ml-1 align-baseline"
                style={{
                  height: "0.8em",
                  background: "var(--rp-text)",
                  animation: "blink-cursor 1.06s step-end infinite",
                }}
              />
            </h1>
            <p
              className="text-sm leading-relaxed sm:text-base md:text-lg"
              style={{ color: "var(--rp-subtle)" }}
            >
              {role} | {subject} @{" "}
              <a
                href={university.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-1 underline-offset-2 hover:decoration-2"
                style={{ color: "var(--rp-foam)" }}
              >
                {university.short}
              </a>{" "}
              | SWE @{" "}
              <a
                href={employer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-1 underline-offset-2 hover:decoration-2"
                style={{ color: "var(--rp-foam)" }}
              >
                {employer.label}
              </a>
            </p>
            <PersonalSocialLinks align="left" />
          </div>

          {/* Right — drawing */}
          <div className="flex flex-1 items-center justify-center">
            <Image
              src="/adam_drawing.png"
              alt="Drawing of Adam"
              width={470}
              height={470}
              className="h-auto w-[78vw] max-w-[470px] rounded-lg"
              priority
            />
          </div>
        </div>
      </section>

      <InfoSection />

      <HomeSections />

      <section className="flex flex-col items-center gap-8 px-4 pb-16">
        {/* Learn more link */}
        <Link
          href="/2d/about"
          className="text-sm tracking-wider transition-colors duration-200 sm:text-base"
          style={{ color: "var(--rp-foam)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--rp-text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--rp-foam)")}
        >
          Learn more about me! →
        </Link>
        <Link
          href="/2d/socials"
          className="text-sm tracking-wider transition-colors duration-200 sm:text-base"
          style={{ color: "var(--rp-foam)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--rp-text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--rp-foam)")}
        >
          Connect with me! →
        </Link>
      </section>

      <InfoBar />
    </TwoDLayout>
  );
}

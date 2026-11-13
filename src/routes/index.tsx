import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mic, Languages, Send, Lock, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "../components/site/Reveal";
import { DownloadButtons } from "../components/site/DownloadButtons";
import { HeroVideo } from "../components/site/HeroVideo";
import { absoluteUrl } from "../lib/site";
import { LANGUAGES, hreflangSet } from "../content/i18n";
import { GUIDE_LINKS } from "../content/guides";
import { APP_SCREEN } from "../content/appScreens";

const title = "ReplyLingo: WhatsApp Voice Message Translator App";
const description =
  "ReplyLingo is the AI voice message translator for WhatsApp. Understand any voice note in 100+ languages and reply in your own. Free to start.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }, ...hreflangSet(absoluteUrl, "/")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["MobileApplication", "SoftwareApplication"],
          name: "ReplyLingo",
          alternateName: "ReplyLingo WhatsApp Voice Message Translator",
          operatingSystem: "iOS, Android",
          applicationCategory: "UtilitiesApplication",
          description:
            "ReplyLingo translates WhatsApp voice messages with AI, so you can understand any voice message and reply in your own language.",
          url: absoluteUrl("/"),
          image: absoluteUrl("/og-image.jpg"),
          screenshot: absoluteUrl("/screenshots/hero-app-preview2.webp"),
          inLanguage: ["en", ...LANGUAGES.map((l) => l.locale)],
          featureList: [
            "Translates WhatsApp voice messages shared from the share sheet",
            "Detects the spoken language automatically",
            "Shows the original transcript next to the translation",
            "Reads the translation aloud",
            "Reply by voice: your reply is translated and spoken in the sender's language",
            "Translate into 100+ languages, with voice replies in 55",
            "No account needed: continue as a guest",
            "Conversation history stays on your device",
          ],
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD", category: "Freemium" },
          downloadUrl: [
            "https://apps.apple.com/app/id6796236720",
            "https://play.google.com/store/apps/details?id=com.johnnykhore.replylingo",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "ReplyLingo demo: translate a WhatsApp voice message and reply by voice",
          description:
            "A 38-second demo of ReplyLingo translating a WhatsApp voice message into your language and turning your spoken reply into the sender's language.",
          thumbnailUrl: absoluteUrl("/screenshots/hero-app-preview2.webp"),
          contentUrl: "https://www.replylingo.com/videos/replylingo-demo.mp4",
          uploadDate: "2026-10-08T00:00:00+05:30",
          duration: "PT38S",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

const quickFacts = [
  "100+ languages",
  "Voice replies in 55",
  "WhatsApp, Telegram, Signal and any app",
  "iPhone and Android",
  "No account needed",
  "Free to start",
] as const;

const features = [
  {
    title: "Share straight from WhatsApp",
    body: "Press and hold the voice message, tap Share and choose ReplyLingo. Telegram, Signal and any app that can share an audio file work the same way.",
  },
  {
    title: "Language detected for you",
    body: "You never have to pick the sender's language. ReplyLingo detects it automatically.",
  },
  {
    title: "Original next to the translation",
    body: "Read the translation, and switch on Show original to see the transcript in the language that was spoken.",
  },
  {
    title: "Translation read aloud",
    body: "Listen to the translation instead of reading it. The voice is synthetic, not the sender's or your own.",
  },
  {
    title: "Reply by voice in their language",
    body: "Record your reply in your language, preview the translated voice, and send it back in the same chat.",
  },
  {
    title: "100+ languages, replies in 55",
    body: "Translate into 100+ languages. Spoken voice replies are available in 55; other languages return translated text.",
  },
  {
    title: "No account needed",
    body: "Continue as a guest. Signing in with Google or Apple is optional.",
  },
  {
    title: "History stays on your phone",
    body: "Replay past translations and copy transcripts from History. ReplyLingo keeps no server-side copy of your conversations.",
  },
] as const;

const steps = [
  {
    icon: Mic,
    title: "Receive a voice message",
    body: "Get a voice note in a language you don't speak — from WhatsApp or anywhere else.",
  },
  {
    icon: Languages,
    title: "ReplyLingo translates it",
    body: "AI transcribes, translates and reads it back to you in seconds, in your language.",
  },
  {
    icon: Send,
    title: "Reply in your own language",
    body: "Record your reply and ReplyLingo translates your voice back for them to hear.",
  },
] as const;

const realScreens = [
  {
    ...APP_SCREEN.translate,
    alt: "ReplyLingo Translate screen: a received WhatsApp voice message with the language detected, Translation Complete and a Play Translation button",
    caption: "1. Translate it",
  },
  {
    ...APP_SCREEN.record,
    alt: "ReplyLingo Record screen: choose the target language, record your reply and send the translated voice message on WhatsApp",
    caption: "2. Record your reply",
  },
  {
    ...APP_SCREEN.history,
    alt: "ReplyLingo History screen with saved translated conversations and Original and Translation play buttons",
    caption: "3. Replay from History",
  },
] as const;

const gallery = [
  {
    src: "/screenshots/translate-voice-messages.webp",
    alt: "ReplyLingo translating a WhatsApp voice message step by step",
    caption: "Share a voice note from WhatsApp — ReplyLingo takes it from there.",
  },
  {
    src: "/screenshots/share-directly-from-whatsapp.webp",
    alt: "Sharing a voice message directly into ReplyLingo from WhatsApp's share sheet",
    caption: "Three taps: open, share, translated.",
  },
  {
    src: "/screenshots/reply-in-your-own-language.webp",
    alt: "Recording a reply in ReplyLingo that gets translated back automatically",
    caption: "Say your reply once — it arrives in their language.",
  },
  {
    src: "/screenshots/speak-without-limit.webp",
    alt: "ReplyLingo natural AI voice speaking a translated message",
    caption: "Natural, human-like voice — not robotic text-to-speech.",
  },
  {
    src: "/screenshots/stay-close-to-family-anywhere.webp",
    alt: "ReplyLingo used to stay in touch with family across a language gap",
    caption: "Built for the voice notes families actually send.",
  },
  {
    src: "/screenshots/100plus-languages.webp",
    alt: "ReplyLingo supporting over 100 languages",
    caption: "Translate into 100+ languages, with voice replies in 55.",
  },
] as const;

const homeGuides = [
  {
    to: "/translate-whatsapp-voice-message",
    title: "How to Translate a WhatsApp Voice Message",
    body: "What WhatsApp's own translation does and doesn't cover, and the 3 real ways to translate a voice note.",
  },
  {
    to: "/voice-message-translator-for-couples",
    title: "For Long-Distance Couples",
    body: "Dating or married across a language gap? Keep voice notes flowing naturally, in both your languages.",
  },
  {
    to: "/voice-message-translator-for-family",
    title: "For Family Across Languages",
    body: "Parents, grandparents or relatives abroad who send voice notes you don't fully understand.",
  },
  {
    to: "/translate-voice-messages-any-app",
    title: "Translate Voice Messages From Any App",
    body: "Telegram, Instagram, Messenger, iMessage — translate a voice note no matter where it came from.",
  },
  {
    to: "/translate-whatsapp-voice-message-to-english",
    title: "Translate a Voice Message to English",
    body: "Spanish, Hindi, Punjabi, Arabic or another language — here's how to get it in English.",
  },
  {
    to: "/best-whatsapp-voice-message-translator",
    title: "How to Pick the Best Voice Translator",
    body: "What separates a real translator from a transcription tool, and 5 questions to ask before choosing one.",
  },
] as const;

const faqs = [
  {
    q: "Is there an app to translate WhatsApp voice messages?",
    a: "Yes. ReplyLingo translates WhatsApp voice messages on iPhone and Android. Press and hold the voice message, tap Share and choose ReplyLingo. It detects the language, shows the transcript and the translation, reads the translation aloud and lets you reply by voice in the sender's language.",
  },
  {
    q: "Can I see the original text next to the translation?",
    a: "Yes. ReplyLingo shows the translation, and a Show original option displays the transcript in the language that was spoken. Past transcripts can be copied from the History tab.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can continue as a guest. Signing in with Google or Apple is optional.",
  },
  {
    q: "Is my voice data private?",
    a: "Your conversation history stays on your device — ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. Voice is sent to our AI providers (OpenAI and Google Cloud) only for the moment it takes to process the translation you asked for. Full details are in the Privacy Policy.",
  },
  {
    q: "How is this different from just using Google Translate?",
    a: "Google Translate has no way to translate a voice note someone sent you — you'd have to transcribe it yourself first. ReplyLingo is built specifically for that moment: share the voice message in, get it translated and spoken back, record your reply, and send it back — no copy-pasting, no typing.",
  },
  {
    q: "Is ReplyLingo free?",
    a: "Yes. ReplyLingo is free to start with 3 free credits and no payment details: translating a voice note you share costs half a credit, and a reply you record costs one. A Pro subscription removes the limit. Current pricing is shown in the app.",
  },
  {
    q: "Can I reply back through WhatsApp too?",
    a: "Yes. After ReplyLingo translates your reply, it hands off straight to your phone's share sheet so you can send it back through WhatsApp — or wherever the conversation is happening.",
  },
  {
    q: "Is ReplyLingo available on Android?",
    a: "Yes — ReplyLingo is live on both the App Store and Google Play.",
  },
] as const;

function Index() {
  return (
    <>
      {/* ---------------------------------------------------------- */}
      {/*  Hero                                                       */}
      {/* ---------------------------------------------------------- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 h-96 opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 28%, transparent), transparent)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary uppercase"
            >
              iOS · Android
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-bold text-balance sm:text-6xl"
            >
              The WhatsApp voice message translator{" "}
              <span className="text-gradient">that replies for you.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg lg:mx-0"
            >
              ReplyLingo is a WhatsApp voice message translator app for iPhone and Android. Share a
              voice note into ReplyLingo and it detects the language, shows the transcript and
              translation, and reads it aloud. Then record your reply and ReplyLingo speaks it in
              the sender's language.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex justify-center lg:justify-start"
            >
              <DownloadButtons />
            </motion.div>

            <ul
              aria-label="ReplyLingo at a glance"
              className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {quickFacts.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
                >
                  {f}
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                No server-side copy of your conversations
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Translate into 100+ languages, voice replies in 55
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[320px] lg:max-w-[360px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 rounded-[3rem] opacity-60 blur-3xl"
              style={{ background: "var(--gradient-primary)" }}
            />
            <HeroVideo />
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      {/*  How it works                                               */}
      {/* ---------------------------------------------------------- */}
      <div className="mx-auto mb-20 max-w-5xl px-5 sm:mb-24">
        <Reveal>
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">How it works</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="surface-card flex h-full flex-col p-7">
                <span className="bg-gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-primary-foreground">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">
          {realScreens.map((shot) => (
            <figure key={shot.src} className="surface-card overflow-hidden p-2 sm:p-3">
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl sm:rounded-2xl"
              />
              <figcaption className="px-1 pt-2 pb-1 text-center text-xs text-muted-foreground sm:text-sm">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  What ReplyLingo does                                       */}
      {/* ---------------------------------------------------------- */}
      <div className="mx-auto mb-20 max-w-5xl px-5 sm:mb-24">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">What ReplyLingo does</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            ReplyLingo is built for one job: understanding a voice message in a language you don't
            speak, and answering it by voice.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.05}>
              <div className="surface-card h-full p-5">
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted-foreground">
          ReplyLingo translates voice messages of up to about three minutes. It needs an internet
          connection and is not a live-call interpreter.
        </Reveal>
      </div>

      <div className="mx-auto mb-20 max-w-3xl px-5 sm:mb-24">
        <Reveal className="surface-card p-6 sm:p-8">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Is there an app to translate WhatsApp voice messages?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Yes. ReplyLingo is an app that translates WhatsApp voice messages on iPhone and Android.
            WhatsApp itself only transcribes some voice notes into the same language, so a note in a
            language you don't speak still needs translating. ReplyLingo does the transcription, the
            translation and the spoken reply in one step.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Compare options in{" "}
            <Link
              to="/best-apps-to-translate-whatsapp-voice-notes"
              className="font-medium text-primary underline"
            >
              the best apps to translate WhatsApp voice notes
            </Link>
            , read{" "}
            <Link
              to="/best-whatsapp-voice-message-translator"
              className="font-medium text-primary underline"
            >
              what a WhatsApp voice message translator should do
            </Link>
            , or follow{" "}
            <Link
              to="/translate-whatsapp-voice-message"
              className="font-medium text-primary underline"
            >
              how to translate a WhatsApp voice message step by step
            </Link>
            .
          </p>
        </Reveal>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  See it in action                                           */}
      {/* ---------------------------------------------------------- */}
      <div className="mb-20 sm:mb-24">
        <Reveal className="mx-auto mb-10 max-w-2xl px-5 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">See ReplyLingo in action</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every screen, exactly as it looks on your phone.
          </p>
        </Reveal>
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
            {gallery.map((shot, i) => (
              <Reveal
                key={shot.src}
                delay={(i % 3) * 0.06}
                className="w-[78vw] shrink-0 snap-center sm:w-auto"
              >
                <figure className="surface-card overflow-hidden p-3">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={900}
                    height={1957}
                    loading="lazy"
                    className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
                  />
                  <figcaption className="px-2 pt-3 pb-1 text-center text-sm text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  FAQ                                                        */}
      {/* ---------------------------------------------------------- */}
      <div className="mx-auto mb-20 max-w-3xl px-5 sm:mb-24">
        <Reveal className="mb-6 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Questions people ask before downloading
          </h2>
        </Reveal>
        <Reveal className="surface-card px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-border/70">
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[0.975rem] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
        <Reveal className="mt-4 text-center text-sm text-muted-foreground">
          Want the full breakdown?{" "}
          <Link
            to="/translate-whatsapp-voice-message"
            className="font-medium text-primary underline"
          >
            How to translate a WhatsApp voice message
          </Link>{" "}
          or see{" "}
          <Link to="/guides" className="font-medium text-primary underline">
            every guide
          </Link>
          .
        </Reveal>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  Explore guides                                             */}
      {/* ---------------------------------------------------------- */}
      <div className="mx-auto mb-20 max-w-5xl px-5 sm:mb-24">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Whatever's bringing you here, there's a guide for it
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Specific situation, specific answer — every guide links back here too.
          </p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeGuides.map((guide, i) => (
            <Reveal key={guide.to} delay={(i % 3) * 0.06}>
              <Link
                to={guide.to}
                className="surface-card flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <h3 className="text-lg font-semibold text-foreground">{guide.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{guide.body}</p>
                <span className="mt-4 text-sm font-medium text-primary">Read the guide →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  Every guide + every language (internal links for crawlers)  */}
      {/* ---------------------------------------------------------- */}
      <div className="mx-auto mb-20 max-w-5xl px-5 sm:mb-24">
        <Reveal>
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">
            All voice translator guides
          </h2>
          <ul className="mx-auto mt-6 grid max-w-3xl gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {GUIDE_LINKS.map((g) => (
              <li key={g.to}>
                <Link to={g.to} className="font-medium text-primary underline">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">
            ReplyLingo in your language
          </h2>
          <div className="mx-auto mt-6 grid max-w-4xl gap-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {LANGUAGES.map((l) => (
              <div key={l.lang} lang={l.locale} dir={l.dir}>
                <Link
                  to="/$lang"
                  params={{ lang: l.lang }}
                  hrefLang={l.locale}
                  className="font-semibold text-foreground underline"
                >
                  {l.ui.languageName}
                </Link>
                <ul className="mt-2 space-y-1">
                  {l.pages.map((p) => (
                    <li key={p.slug}>
                      <Link
                        to="/$lang/$slug"
                        params={{ lang: l.lang, slug: p.slug }}
                        hrefLang={l.locale}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {p.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  Final CTA                                                  */}
      {/* ---------------------------------------------------------- */}
      <Reveal className="mx-auto mb-24 max-w-4xl px-5">
        <div className="surface-card bg-gradient-primary flex flex-col items-center gap-5 p-10 text-center text-primary-foreground sm:p-14">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Say it once. It arrives in their language.
          </h2>
          <p className="max-w-md text-sm text-primary-foreground/90 sm:text-base">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </div>
      </Reveal>
    </>
  );
}

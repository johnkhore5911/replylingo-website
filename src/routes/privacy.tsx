import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";
import { PageHero, Prose, Section, Bullets } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { PrivacyLanguageSelect } from "../components/site/PrivacyLanguageSelect";
import { PRIVACY_STORAGE_KEY, pickPrivacyLang, privacyHreflang } from "../content/privacy/langs";
import { absoluteUrl } from "../lib/site";

const title = "Privacy Policy — ReplyLingo";
const description =
  "How ReplyLingo handles your data: voice and audio, transcripts, translations, AI processing, retention, deletion and your consent choices.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/privacy") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/privacy") }, ...privacyHreflang(absoluteUrl)],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const navigate = useNavigate();

  // Open the policy in the visitor's browser language the first time they arrive. Client-side only
  // (crawlers and people whose first language is English stay here), and never after the visitor has
  // picked a language in the dropdown, English included.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(PRIVACY_STORAGE_KEY)) return;
    } catch {
      /* storage unavailable: still fine, we just redirect by browser language */
    }
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
    const target = pickPrivacyLang(preferred);
    if (target) navigate({ to: "/$lang/privacy", params: { lang: target }, replace: true });
  }, [navigate]);

  return (
    <>
      <PageHero
        eyebrow="Last updated: December 2026"
        title="Privacy Policy"
        subtitle="The short version: ReplyLingo never keeps your audio, transcripts or translations, and nobody listens to your voice messages. This policy explains exactly what is processed, who receives it, why, and the small amount we keep."
      />

      <Prose>
        <PrivacyLanguageSelect current="en" label="Language" />

        <Reveal delay={0.02} className="mb-8 rounded-4xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold sm:text-xl">The short version: we never keep your voice</h2>
              <ol className="mt-4 space-y-4 text-[0.975rem] leading-relaxed text-muted-foreground">
                <li>
                  <strong className="text-foreground">1. Your audio is used only to translate, then deleted. Nobody listens to it.</strong>{" "}
                  When you share or record a voice message, the audio goes over an encrypted
                  connection to{" "}<strong className="text-foreground">Groq</strong>, which turns it
                  into text (if Groq is unavailable,{" "}
                  <strong className="text-foreground">OpenAI</strong> does this instead).{" "}
                  <strong className="text-foreground">OpenAI</strong> then translates the text. No
                  person at ReplyLingo listens to your audio or reads your messages. Most voice
                  messages are processed in memory only and never saved. Larger files (over 2 MB) are
                  uploaded to a private, encrypted storage bucket on{" "}
                  <strong className="text-foreground">Cloudflare R2</strong> only because they are too
                  big to send directly; they are deleted as soon as processing finishes, whether it
                  succeeds or fails, and an automatic cleanup removes anything left over within 1 day.
                  The transcript, the translation and the generated voice are never stored on our
                  servers.
                </li>
                <li>
                  <strong className="text-foreground">2. The voice is generated from text, not from your recording.</strong>{" "}
                  Only the translated text (never your audio) is sent to{" "}
                  <strong className="text-foreground">Google Cloud Text-to-Speech</strong> (or, for a
                  few languages such as Persian, Zulu and Irish,{" "}
                  <strong className="text-foreground">ElevenLabs</strong>) to create the spoken
                  translation, which goes straight back to your phone.
                </li>
                <li>
                  <strong className="text-foreground">3. Your history stays on your phone.</strong>{" "}
                  Conversations are kept only on your own device. There is no copy on our servers, so
                  there is nothing for us to read, sell or lose.
                </li>
                <li>
                  <strong className="text-foreground">4. Beyond basic sign-in details, the only thing we keep is usage, to prevent abuse.</strong>{" "}
                  If you sign in with Apple or Google we keep your basic sign-in details; guests have none. On top of that we keep only a counter: your account ID, how many free translations have been
                  used, your subscription status and a hashed device identifier, so free credits
                  cannot be abused. That is all. None of it contains audio, text or what you said.
                  If you delete your account, we remove it and everything tied to it. We keep only the
                  hashed device identifier and its free-usage counter, with no link to you or your
                  account, and remove it after 12 months without use. If you write to us through
                  Help &amp; feedback, we also keep the text of that conversation (and your account ID)
                  for 12 months so we can reply, then delete it automatically.
                </li>
              </ol>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                For full transparency, Groq, OpenAI, Google and ElevenLabs process the data to return
                your result under their own terms. ReplyLingo has turned on Groq's Zero Data
                Retention, so Groq does not store your audio or its transcript. OpenAI states that it does not train its models
                on API data and does not retain audio sent for transcription; text sent for
                translation may be held by OpenAI for up to 30 days for abuse monitoring under its
                standard terms. Google states that it does not log the text sent to Cloud
                Text-to-Speech. See{" "}
                <a
                  className="font-medium text-primary underline"
                  href="https://console.groq.com/docs/your-data"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Groq's data policy
                </a>
                ,{" "}
                <a
                  className="font-medium text-primary underline"
                  href="https://developers.openai.com/api/docs/guides/your-data"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenAI's data controls
                </a>{" "}
                and{" "}
                <a
                  className="font-medium text-primary underline"
                  href="https://docs.cloud.google.com/text-to-speech/docs/data-logging"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google's data logging policy
                </a>
                . Their practices are as published by them in December 2026 and may change.
              </p>
            </div>
          </div>
        </Reveal>

        <Section title="Introduction">
          <p>ReplyLingo values your privacy.</p>
          <p>
            ReplyLingo helps users translate voice messages using AI while keeping user privacy and
            security a priority.
          </p>
          <p>
            ReplyLingo relies on third-party AI providers —{" "}
            <strong className="text-foreground">Groq</strong>,{" "}
            <strong className="text-foreground">OpenAI</strong>,{" "}
            <strong className="text-foreground">Google Cloud</strong> and{" "}
            <strong className="text-foreground">ElevenLabs</strong> — to deliver its core translation
            features, and on <strong className="text-foreground">Cloudflare R2</strong> for
            short-lived storage of large audio files while they are processed. For languages without a spoken voice, ReplyLingo returns the translated text
            only and sends nothing to a text-to-speech provider. The sections below describe that
            processing in detail.
          </p>
        </Section>

        <Section title="1. Information We Collect — Voice and Audio Data" delay={0.04}>
          <p>
            ReplyLingo may process the following audio, and only because you explicitly use the
            app's voice and translation functionality:
          </p>
          <Bullets
            items={[
              "Voice recordings you make with your device microphone inside ReplyLingo",
              "Audio files you share into ReplyLingo from another application",
              "Audio you submit for translation",
              "Audio used to generate or provide a translated response",
            ]}
          />
          <p>ReplyLingo does not record audio in the background or without your action.</p>
        </Section>

        <Section title="Transcribed Text" delay={0.04}>
          <p>
            Voice recordings and shared audio may be converted into text through speech-to-text
            processing so that the message can be read and translated.
          </p>
        </Section>

        <Section title="Translation Text" delay={0.04}>
          <p>
            Transcribed text, or text you type yourself, may be processed to translate the message
            into the language you select.
          </p>
        </Section>

        <Section title="Generated Audio" delay={0.04}>
          <p>
            When you request a spoken translation or voice reply, translated text may be converted
            into spoken audio and returned to you inside the app.
          </p>
        </Section>

        <Section title="Account Information" delay={0.04}>
          <p>Users may sign in using:</p>
          <Bullets items={["Apple Sign In", "Google Sign In", "Continue as Guest"]} />
          <p>When signing in with Apple or Google we may receive:</p>
          <Bullets items={["Name", "Email Address", "Authentication Identifier"]} />
          <p>
            An account is not required to use ReplyLingo — Guest mode works without creating one.
          </p>
        </Section>

        <Section title="Conversation History" delay={0.04}>
          <p>
            Conversation history — including your messages, transcripts, translations and related
            audio references — is stored locally on your own device using AsyncStorage.
          </p>
          <p>
            ReplyLingo does not maintain a server-side copy of your conversation history. Audio,
            transcripts and translations are transmitted to the AI providers listed below only while
            a translation request is being performed.
          </p>
        </Section>

        <Section title="2. How We Collect Information" delay={0.04}>
          <p className="font-semibold text-foreground">Microphone recordings</p>
          <p>
            When you record your voice in ReplyLingo, the app accesses the microphone and processes
            that recording to provide speech-to-text, translation and/or spoken output. Microphone
            access is requested through your operating system and can be revoked in your device
            settings at any time.
          </p>
          <p className="font-semibold text-foreground">Shared audio</p>
          <p>
            When you share audio into ReplyLingo from another application, ReplyLingo processes that
            audio to provide the translation you requested.
          </p>
          <p className="font-semibold text-foreground">User-entered information</p>
          <p>
            Text you type into ReplyLingo, and the language settings you choose, are processed to
            provide translation and related functionality.
          </p>
          <p className="font-semibold text-foreground">Conversation history</p>
          <p>
            History entries are created on your device as you use the app and are written to local
            device storage (AsyncStorage). They are not uploaded to a ReplyLingo server.
          </p>
        </Section>

        <Section title="3. Third-Party AI Processing" delay={0.04}>
          <p>
            ReplyLingo uses third-party AI services to provide its voice translation functionality.
            The providers are named explicitly below.
          </p>
          <p className="font-semibold text-foreground">Groq</p>
          <p>
            ReplyLingo sends your voice recording to Groq to convert speech into text
            (speech-to-text). Groq is used first for every voice message. ReplyLingo has turned on
            Groq's Zero Data Retention, so Groq does not store your audio or its transcript.
          </p>
          <p className="font-semibold text-foreground">OpenAI</p>
          <p>
            ReplyLingo sends the transcript to OpenAI to detect its language and translate it into
            the language you selected. If Groq cannot process a voice message, the recording is sent
            to OpenAI for speech-to-text instead. Data is sent only when you trigger a translation
            or transcription; no data is sent to any AI provider when the app is idle.
          </p>
          <p className="font-semibold text-foreground">Google Cloud</p>
          <p>
            ReplyLingo sends translated text to Google Cloud to generate spoken audio when you
            request an audio translation or spoken reply. Google Cloud receives the text needed to
            synthesise that speech; it is not used for any other purpose. For languages without a
            spoken voice, no text is sent to Google Cloud: you receive the translated text only.
          </p>
          <p className="font-semibold text-foreground">ElevenLabs</p>
          <p>
            For a few languages that Google Cloud has no voice for (such as Persian, Zulu and
            Irish), the translated text is sent to ElevenLabs to generate the spoken translation.
            ElevenLabs receives text only, never your recording.
          </p>
          <p className="font-semibold text-foreground">Cloudflare R2 (temporary storage)</p>
          <p>
            Voice messages larger than 2 MB are too big to send to our server directly, so the app
            uploads them to a private, encrypted Cloudflare R2 storage bucket that only ReplyLingo's
            server can access. Our server reads the file, processes it as described above, and
            deletes it as soon as processing finishes, whether it succeeds or fails. As a safety net,
            an automatic rule deletes any file still left in the bucket after 1 day. Smaller voice
            messages are never uploaded to storage at all.
          </p>
          <p>
            Each provider processes the data only to return the result of your request. Their own
            handling of data is governed by their respective privacy policies and the terms under
            which ReplyLingo accesses their APIs.
          </p>
        </Section>

        <Section title="Provider transparency" delay={0.04}>
          <div className="-mx-2 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-3 py-3 font-semibold text-foreground">Provider</th>
                  <th className="px-3 py-3 font-semibold text-foreground">Purpose</th>
                  <th className="px-3 py-3 font-semibold text-foreground">Data that may be sent</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border align-top">
                  <td className="px-3 py-4 font-semibold text-primary">Groq</td>
                  <td className="px-3 py-4">Speech-to-text (used first)</td>
                  <td className="px-3 py-4">Voice recordings</td>
                </tr>
                <tr className="border-b border-border align-top">
                  <td className="px-3 py-4 font-semibold text-primary">OpenAI</td>
                  <td className="px-3 py-4">
                    Language detection and AI translation; speech-to-text backup if Groq is unavailable
                  </td>
                  <td className="px-3 py-4">
                    Transcripts and translation text; voice recordings only when used as the backup
                  </td>
                </tr>
                <tr className="border-b border-border align-top">
                  <td className="px-3 py-4 font-semibold text-primary">Google Cloud</td>
                  <td className="px-3 py-4">Text-to-speech</td>
                  <td className="px-3 py-4">
                    Translated text used to generate spoken audio
                  </td>
                </tr>
                <tr className="border-b border-border align-top">
                  <td className="px-3 py-4 font-semibold text-primary">ElevenLabs</td>
                  <td className="px-3 py-4">Text-to-speech for a few languages (e.g. Persian, Zulu, Irish)</td>
                  <td className="px-3 py-4">Translated text used to generate spoken audio</td>
                </tr>
                <tr className="align-top">
                  <td className="px-3 py-4 font-semibold text-primary">Cloudflare R2</td>
                  <td className="px-3 py-4">Temporary storage for voice messages over 2 MB</td>
                  <td className="px-3 py-4">
                    The audio file only, deleted right after processing (automatic cleanup within 1 day)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="4. Data Flow" delay={0.04}>
          <ol className="space-y-3">
            {[
              "You record audio with the microphone, share audio into ReplyLingo, or type text.",
              "If the file is larger than 2 MB, it is first uploaded to a private Cloudflare R2 storage bucket so our server can receive it; smaller files go straight to our server.",
              "The audio is sent to Groq for transcription (OpenAI is used instead if Groq is unavailable).",
              "The resulting text is sent to OpenAI to detect its language and translate it into your selected language.",
              "When spoken output is requested, the translated text is sent to Google Cloud (or ElevenLabs for a few languages) to generate audio; languages without a spoken voice receive text only.",
              "Any temporary copy of a large file in Cloudflare R2 is deleted as soon as processing finishes, whether it succeeded or failed.",
              "ReplyLingo returns the translated text and/or generated audio to you in the app.",
              "The result, along with your conversation entry, is stored locally on your device. ReplyLingo does not keep a server-side copy of the audio, transcript, translation or generated audio.",
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="5. Purpose of Processing" delay={0.04}>
          <p>Your data is processed only to:</p>
          <Bullets
            items={[
              "Convert spoken language into text",
              "Translate messages between languages",
              "Generate spoken translations and replies",
              "Provide the core ReplyLingo voice translation functionality",
              "Maintain your conversation history on your device",
            ]}
          />
          <p>
            Your conversations are never used for advertising, profiling or any unrelated purpose.
          </p>
        </Section>

        <Section title="6. Data Retention" delay={0.04}>
          <Bullets
            items={[
              "Original voice recordings and shared audio: kept on your device as part of your conversation history; not retained on a ReplyLingo server.",
              "Transcripts, translations and generated audio: kept on your device as part of your conversation history; not retained on a ReplyLingo server.",
              "Data sent to Groq, OpenAI, Google Cloud or ElevenLabs: ReplyLingo does not retain it. Transcripts, translations and generated voice are held in memory only while your request is processed and are never written to disk or to a database. Nobody at ReplyLingo listens to your audio or reads your messages.",
              "Large voice messages (over 2 MB): kept in a private Cloudflare R2 storage bucket only while they are processed, then deleted immediately, whether processing succeeds or fails. An automatic rule deletes anything left over after 1 day. Smaller voice messages are never stored.",
              "Usage records (account ID, translation counters, subscription status, a hashed device identifier, and technical call logs that contain only the provider name, timing and success): kept to enforce free limits and prevent abuse. They contain no audio and no text.",
              "Anti-abuse device record (a one-way hash of a device identifier, a counter of free translations used on that device, and whether a one-time promotional bonus was already used): used only to enforce free limits and prevent abuse, for app functionality and security only. When you delete your account it is unlinked from the account and no longer tied to you; it is not used for advertising or tracking and is not shared. It is automatically deleted after 12 months without use.",
              "The only audio on ReplyLingo servers is ReplyLingo's own pre-generated sample voices and the short \"Sent with ReplyLingo\" tag, never anyone's recordings.",
              "Account information (name, email, authentication identifier from Apple or Google sign in): retained while your account exists, and deleted when you request account deletion.",
              "Help & feedback messages (the text you choose to send us from Settings, our replies, your account ID, app version and app language): used only to answer you and fix problems, never for advertising. Each message is deleted automatically 12 months after it was written, and all of them are deleted immediately when you delete your account.",
            ]}
          />
          <p>
            Locally stored data remains on your device until you delete it, clear the app's data, or
            uninstall the app. ReplyLingo does not apply a fixed expiry period to data stored on
            your device.
          </p>
        </Section>

        <Section title="7. Data Deletion" delay={0.04}>
          <Bullets
            items={[
              "Conversation history, audio, transcripts and translations: delete your history from inside the ReplyLingo app, or clear the app's data / uninstall the app to remove all locally stored content.",
              "Account information: email support@replylingo.com to request deletion of your account, authentication data and support correspondence.",
            ]}
          />
          <p>
            Because ReplyLingo does not retain your audio, transcripts or translations on a server,
            there is no server-side conversation data for us to delete. When your account is deleted,
            the account record, sign-in identifiers, name, email, your Help & feedback conversation and any
            other feedback you submitted are deleted. The only thing we keep is the anti-abuse device record described in section 6
            (a one-way hash of a device identifier and a free-usage counter, with no link to you or your
            account), so that deleting and re-creating an account cannot be used to obtain free usage
            again; it is removed automatically after 12 months without use. Data processed by Groq,
            OpenAI, Google Cloud or ElevenLabs as part of fulfilling a request is handled under their own
            policies and is outside ReplyLingo's direct control; we cannot promise deletion of
            information we do not hold. Large voice messages temporarily held in Cloudflare R2 are
            already deleted right after processing (and within 1 day at the latest), so there is
            nothing left there to delete.
          </p>
        </Section>

        <Section title="8. AI Processing Consent" delay={0.04}>
          <p>
            ReplyLingo's translation features cannot work without AI processing. By using the
            recording, sharing or translation features you are informed that your voice, audio and
            text may be sent to Groq, OpenAI, Google Cloud and ElevenLabs,
            as described above, for the sole purpose of producing the translation or spoken output you
            requested.
          </p>
          <p>
            You control this at all times: no audio or text is sent to any AI provider unless you
            start a translation. You can also revoke ReplyLingo's microphone permission in your
            device settings, or stop using the AI features, at any time.
          </p>
        </Section>

        <Section title="9. Effect of Withdrawing Consent" delay={0.04}>
          <p>
            If you withdraw consent for AI processing, ReplyLingo will no longer send your voice,
            audio or text to the applicable AI providers. Features that depend on AI processing,
            including transcription, translation and voice generation, will be unavailable until
            consent is provided again. Conversation history already stored on your device is not
            affected and can be deleted separately.
          </p>
        </Section>

        <Section title="Analytics" delay={0.04}>
          <p>We may collect anonymous analytics including:</p>
          <Bullets items={["App version", "Device model", "Crash logs", "Feature usage"]} />
          <p>No personal conversations are used for advertising.</p>
        </Section>

        <Section title="Subscriptions" delay={0.04}>
          <p>Subscriptions are managed using RevenueCat.</p>
          <p>RevenueCat may collect subscription status necessary to manage purchases.</p>
        </Section>

        <Section title="Data Security" delay={0.04}>
          <p>
            We use industry standard security practices. Data transmitted to AI providers is sent
            over encrypted connections. Most audio is processed in memory only. Large voice messages
            (over 2 MB) are held briefly in a private, encrypted Cloudflare R2 bucket that only our
            server can access, and are deleted as soon as processing finishes (within 1 day at the
            latest). Nothing is written to a database, so there is no stored recording that could be
            leaked.
          </p>
        </Section>

        <Section title="Deleting Your Account" delay={0.04}>
          <p>
            Users may request deletion of their account and associated information by contacting{" "}
            <a className="font-medium text-primary underline" href="mailto:support@replylingo.com">
              support@replylingo.com
            </a>
            .
          </p>
        </Section>

        <Section title="Children's Privacy" delay={0.04}>
          <p>ReplyLingo is not intended for children under 13.</p>
        </Section>

        <Section title="Contact" delay={0.04}>
          <p className="font-semibold text-foreground">John Khore</p>
          <p>
            Email:{" "}
            <a className="font-medium text-primary underline" href="mailto:support@replylingo.com">
              support@replylingo.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a className="font-medium text-primary underline" href="tel:+919056653906">
              +91 9056653906
            </a>
          </p>
        </Section>
      </Prose>
    </>
  );
}
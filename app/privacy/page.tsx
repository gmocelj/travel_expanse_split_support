import type { Metadata } from "next"
import Link from "next/link"
import { englishPageMetadata } from "@/lib/i18n/metadata"
import { ogImagePath } from "@/lib/og-images"
import { LegalList, LegalPage, LegalSection, LegalText, SupportContact } from "@/components/legal/legal-page"

export const metadata: Metadata = englishPageMetadata("/privacy/", {
  title: "Privacy Policy | Trevvy",
  description:
    "What Trevvy stores on your phone and on our servers, why, who can see it, and how to delete it. No ads, no tracking, and we do not sell your data.",
  image: ogImagePath("privacy"),
})

const strong = "text-foreground"

export default function PrivacyPolicy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="December 11, 2026">
      <LegalSection title="Overview">
        <LegalText>
          Trevvy helps you track and split travel expenses. This policy explains what Trevvy stores, where, why, and
          how you can delete it. In short: without an account your trips stay on your phone; with an account your
          trips are also stored on our servers so you can back them up and share them.
        </LegalText>
      </LegalSection>

      <LegalSection title="Using Trevvy without an account">
        <LegalText>
          You can use Trevvy without signing in. Then all your data stays on your device and is never sent to us:
          trips, participants, expenses, settlements, categories, receipt photos and app preferences. Uninstalling
          the app deletes it.
        </LegalText>
        <LegalText>
          If you buy Premium or a Trip Pass without an account, the App Store or Google Play and RevenueCat tell our
          server about the purchase under a random purchase identifier that RevenueCat creates. It holds no name or
          email address. We keep it so the purchase can move to your account when you sign in; at that point it is
          linked to your account.
        </LegalText>
      </LegalSection>

      <LegalSection title="Using Trevvy with an account">
        <LegalText>
          You can sign in with Apple, with Google, or with your email address. When you do, we store on our servers:
        </LegalText>
        <LegalList
          items={[
            <><strong className={strong}>Account details:</strong> your email address (with Sign in with Apple this can be a private relay address), the display name you choose, and an account identifier.</>,
            <><strong className={strong}>Your trips:</strong> trip names, currencies, dates and budgets; participants; expenses (amounts, categories, notes, who paid and how they are split); settlements; custom categories; and whether you archived a trip.</>,
            <><strong className={strong}>Sharing:</strong> which trips you are a member of, your role, and invitations you create.</>,
          ]}
        />
        <LegalText>
          We use this data to back up your trips, to restore them when you sign in on another phone, and to share
          trips with the people you invite. <strong className={strong}>Receipt photos are never uploaded</strong>; they
          stay on your device. Payment account numbers you enter for <strong className={strong}>Pay with QR</strong> are
          stored only on your device and are never sent to our servers.
        </LegalText>
      </LegalSection>

      <LegalSection title="Guest links">
        <LegalText>
          A trip owner can create a guest link. Anyone who has the link can open the trip in a browser, without an
          account, for as long as the link is valid (up to 90 days, or until the owner revokes it): they see the trip
          name, the participants&apos; names, expenses and settlements, and can add an expense or mark a payment. To
          stop abuse we count requests per link and per day, and per network address per minute; we store the address
          only as a keyed hash, never the address itself, and delete these counters after at most 30 days (the
          address counters after one day). We also count how often a link was opened and used per day; these counts
          contain no address and are deleted with the link.
        </LegalText>
      </LegalSection>

      <LegalSection title="Notifications">
        <LegalText>
          If you allow notifications on a device, we store that device&apos;s notification token, its platform (iOS or
          Android) and your app language on our servers, linked to your account, so we can tell you when a guest adds
          an expense or marks a payment on one of your trips. You can turn notifications off for a single device or
          mute a single trip in the app; turning them off on a device or signing out deletes that device&apos;s token.
          Notifications are delivered by Apple Push Notification service and Google Firebase Cloud Messaging and
          show the trip name and who paid how much for what (several entries at once are shown only as a count).
        </LegalText>
      </LegalSection>

      <LegalSection title="Anonymous usage statistics (optional)">
        <LegalText>
          If you allow it in the app (you are asked once and, if you said no, reminded at most once after six
          months; you can change it at any time in Settings → Anonymous usage statistics), Trevvy sends anonymous
          usage statistics to Google Analytics for Firebase, a service of Google Ireland Limited, which processes them
          on our behalf. We count which features are used, for example that a trip was created or shared, that an
          expense was added by hand or by scanning a receipt, that a payment QR code was shown, or that the plans page
          was opened, together with your app version, device model, operating system, language and approximate region.
          We never send your name, email address, trip names, amounts, notes or any other content of your trips, and
          we do not use an advertising identifier, Google signals or ad personalization. The data is identified only
          by a random app-instance identifier that is not linked to your Trevvy account, is kept for 14 months and is
          used only to improve Trevvy. The legal basis is your consent (Art. 6(1)(a) GDPR), which you can withdraw at
          any time in Settings; withdrawing stops any further collection. Google may process the data outside the EU
          under the EU Standard Contractual Clauses.
        </LegalText>
      </LegalSection>

      <LegalSection title="Who can see your data">
        <LegalList
          items={[
            "Your trips are visible only to you, unless you share them.",
            "When you share a trip, its members see that trip's data and your display name.",
            <>Members see your email address only if you turn on <strong className={strong}>Show my email to trip members</strong> in Settings. Apple private relay addresses are never shown.</>,
            "We do not sell your data and do not use it for advertising.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Service providers">
        <LegalText>We use these providers to run Trevvy. They process data only to provide their service:</LegalText>
        <LegalList
          items={[
            <><strong className={strong}>Supabase</strong> hosts our database and sign-in (account details and trips of signed-in users).</>,
            <><strong className={strong}>Apple</strong> (Sign in with Apple, App Store purchases) and <strong className={strong}>Google</strong> (Google Sign-In, Google Play purchases).</>,
            <><strong className={strong}>RevenueCat</strong> manages subscriptions and links purchases to your account identifier (<a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">privacy policy</a>).</>,
            <><strong className={strong}>ExchangeRate-API</strong> provides exchange rates; no personal data is sent to it.</>,
            <><strong className={strong}>Google Firebase</strong> (Google Ireland Limited) delivers notifications (Firebase Cloud Messaging) and, only if you allow it, processes anonymous usage statistics (Google Analytics for Firebase) (<a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">privacy information</a>).</>,
            <><strong className={strong}>Apple Push Notification service</strong> delivers notifications on iPhone and iPad.</>,
          ]}
        />
      </LegalSection>

      <LegalSection title="Security">
        <LegalText>
          Data is encrypted in transit (HTTPS). Access on our servers is restricted by row-level rules, so every
          request can only read the trips of its own account or the trips shared with it.
        </LegalText>
      </LegalSection>

      <LegalSection title="Retention and deletion">
        <LegalText>
          We keep your account data as long as you have an account. You can delete your account at any time in the
          app (Settings → Account → Delete account) or by email; see{" "}
          <Link href="/delete-account" className="text-primary hover:underline">
            Delete your account
          </Link>{" "}
          for what is deleted and what is kept. Deletion takes effect immediately; copies in our hosting
          provider&apos;s backups expire within 30 days. Purchase and subscription events and records of actions that
          went beyond the free plan are kept for up to 90 days after they happened, also after the account is deleted,
          and are then deleted automatically.
        </LegalText>
      </LegalSection>

      <LegalSection title="Your rights">
        <LegalText>
          You can see and change your data in the app, change your display name in Settings, and delete your account
          there. To request a copy of your data or ask a question about it, contact us. If you are in the EU or UK,
          you also have the right to complain to your data protection authority.
        </LegalText>
      </LegalSection>

      <LegalSection title="Advertising and tracking">
        <LegalText>
          Trevvy contains no advertising and no tracking: we do not use an advertising identifier, do not track you
          across other apps or websites, and do not share data with data brokers. Usage statistics are collected only
          with your consent, as described above.
        </LegalText>
      </LegalSection>

      <LegalSection title="Children's privacy">
        <LegalText>Trevvy does not knowingly collect any information from children under 13 years of age.</LegalText>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <LegalText>
          We may update this policy from time to time. Changes are published on this page with a new date.
        </LegalText>
      </LegalSection>

      <LegalSection title="Contact us">
        <LegalText>If you have any questions about this policy, contact us at:</LegalText>
        <SupportContact />
      </LegalSection>
    </LegalPage>
  )
}

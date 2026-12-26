import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LofiRain handles listening history, optional analytics, Screen Time, and requests about your data.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 25, 2026"
      intro="Learn what stays on your device, what LofiRain LLC receives when you use our apps or website, and how to make a privacy request."
    >
      <p>
        <Link href="#usage">Usage data choices</Link> ·{" "}
        <Link href="#account">Account and data deletion</Link> ·{" "}
        <Link href="/privacy/request">Send a privacy request</Link>
      </p>
      <h2>1. Scope and responsible company</h2>
      <p>
        LofiRain LLC (“LofiRain,” “we,” “us,” or “our”) is responsible for the
        practices described in this Policy. This Policy applies to the LofiRain
        iPhone and Mac apps, lofirain.io, and requests you submit to us
        (collectively, the “Service”). It does not govern third-party services
        that have their own privacy policies, including Apple and websites
        linked from our music credits.
      </p>

      <h2>2. Information we collect</h2>
      <p>The information we handle depends on how you use LofiRain.</p>
      <ul>
        <li>
          <strong>Information you submit.</strong> If you contact us or submit a
          rights-holder request, we receive the information you provide, such as
          your name, email address, artist or organization, relationship to a
          work, track and source details, and message contents.
        </li>
        <li>
          <strong>Website technical data.</strong> Our hosting and security
          providers may automatically process IP address, browser and device
          type, operating system, requested URL, referring URL, timestamps, and
          similar request or diagnostic information needed to deliver, secure,
          and troubleshoot the website.
        </li>
        <li>
          <strong>On your device.</strong> The apps save listening history and
          preferences such as the cloud, activity, timer, ambient mix, volumes,
          and visuals. They also store downloaded or cached audio. In versions
          with endless music, the app generates the music on your device.
        </li>
        <li>
          <strong>Screen Time on iPhone.</strong> Where app blocking is
          available, it requires your permission. Apple’s Screen Time controls
          temporarily restrict access to eligible apps during a session.
          LofiRain manages this on your device. We do not collect a list of
          apps you open or try to open. You can turn blocking off, pause, or
          end the session to lift the restriction.
        </li>
        <li>
          <strong>Account information.</strong> You can listen as a guest on iPhone. If you
          create one, we receive the email address you sign up with, or, if you
          use Sign in with Apple, the email address Apple shares with us (which
          may be a private relay address), along with an account identifier. If
          you sign up with email, your password is handled by our authentication
          provider and we do not see it.
        </li>
        <li>
          <strong>Account sync.</strong> Signing in on iPhone can merge progress
          saved as a guest with your account. We store synced settings, earned
          items, timer records, and listening history. A session record can
          include start and end times, duration, cloud, and activity. Earlier
          versions may also have saved custom cloud names or outfits. We do
          not display your listening history to other listeners.
        </li>
        <li>
          <strong>App usage data.</strong> Depending on your version and{" "}
          <Link href="#usage">sharing choice</Link>, we receive events such as
          app opens, onboarding progress and goals, sound previews, cloud and
          visualizer selections, session starts and stops, listening time,
          and visits to subscription screens. Events can include a timestamp,
          visit identifier, app version and build, operating system version,
          language, and Premium status. We do not include typed text in these
          events.
        </li>
        <li>
          <strong>Subscriptions.</strong> Apple processes App Store purchases.
          We check your subscription to provide Premium. For Mac access, we
          store verified transaction identifiers, expiration dates, and
          revocation status linked to your LofiRain account. Usage events can
          also tell us which plan you selected and whether a purchase or
          restore started, succeeded, was canceled, or failed. Apple does not
          send us your payment card details or Apple Account password.
        </li>
        <li>
          <strong>Reminders.</strong> Your device schedules notifications.
          Usage events can include your notification permission choice and
          whether you opened a reminder, started a session from it, or snoozed
          it.
        </li>
        <li>
          <strong>Information from service providers.</strong> We may receive
          delivery status and basic diagnostic information from providers that
          host the website or deliver messages. Apple may provide app download,
          performance, or crash information according to your device settings
          and Apple’s policies. We do not receive your Apple ID password or full
          payment-card details.
        </li>
      </ul>
      <p>
        The iPhone app can be used without an account. The Mac app requires a
        LofiRain account and an active Premium subscription. We do not intentionally
        collect precise location, contacts, photos, microphone recordings,
        health data, biometric data, government identifiers, or
        financial-account details through the current version of the Service.
      </p>

      <h2>3. How we use information</h2>
      <p>
        We use information to run and protect the Service, save settings and
        listening history, sync progress, verify Premium access, and respond
        to support, privacy, and copyright requests. Usage data helps us
        understand which features people use, troubleshoot problems, and
        improve the apps. We may create aggregate or de-identified reports.
        We also use information to prevent fraud, comply with law, protect
        rights, and enforce our agreements.
      </p>

      <h2>4. How we disclose information</h2>
      <p>We disclose information in the following circumstances.</p>
      <ul>
        <li>
          <strong>Service providers.</strong> Supabase provides authentication,
          progress sync, Premium verification, app usage data storage, and audio
          hosting. Vercel hosts the website. Resend delivers messages you send
          through our forms. Apple provides Sign in with Apple and processes
          App Store purchases under its own privacy policy.
        </li>
        <li>
          <strong>Legal and safety reasons.</strong> We may disclose information
          when we reasonably believe disclosure is required by law, legal
          process, or a valid government request, or is necessary to protect
          rights, safety, security, or prevent fraud or abuse.
        </li>
        <li>
          <strong>Business transfers.</strong> Information may be disclosed as
          part of due diligence or transferred in connection with a merger,
          financing, acquisition, reorganization, bankruptcy, or sale of all or
          part of our business, subject to applicable law.
        </li>
        <li>
          <strong>At your direction.</strong> We may disclose information when
          you direct us or give consent.
        </li>
      </ul>
      <p>
        We do not sell personal information for money. We do not share personal
        information for cross-context behavioral advertising, use it for
        targeted advertising, or knowingly disclose it to data brokers. We do
        not offer financial incentives for personal information.
      </p>

      <h2 id="usage">5. Usage data choices and tracking</h2>
      <p>
        When you see <strong>Share usage data?</strong> during iPhone setup,
        optional analytics stay off until you choose to share. Choosing{" "}
        <strong>Don’t share</strong> gives you the same app features. The app
        saves your choice on that device. It also honors a previously saved
        choice. Older versions without this question may send usage events
        automatically or offer a switch in Settings.
      </p>
      <p>
        If you share usage data as a guest, we use a random identifier for
        that activity. When you sign in, we can link earlier guest events to
        your account. Signed-in events are associated with your account.
        Account sync, subscription verification, and local listening history
        work independently of optional analytics.
      </p>
      <p>
        In LofiRain 2.0 on iPhone, open Settings, choose Privacy and turn off
        Share usage data. This stops optional analytics and clears unsent
        events on that device. You keep your listening history. Some older
        releases offer a sharing switch in Settings and some only ask once.
        You can <Link href="/privacy/request">request withdrawal of consent</Link>{" "}
        or ask us to delete earlier events. Tell us if you used the app as a
        guest. Without an account, we may be unable to match a random
        identifier to you. Sending a request does not change the setting on
        your device.
      </p>
      <p>
        Our website does not use advertising cookies. The apps do not include
        third-party advertising or analytics SDKs. We do not track you across
        other companies’ apps or websites.
        Our website providers may use essential technologies and server logs
        for delivery, security, and diagnostics. We do not sell personal
        information or share it for cross-context behavioral advertising, so
        Do Not Track and Global Privacy Control signals do not change how we
        use your information. We honor applicable opt-out requirements.
      </p>

      <h2>6. Retention</h2>
      <p>
        On-device data generally stays until you change or remove it. Device
        backups can retain copies. We keep account records and synced progress
        while your account is active. Deleting your account removes synced
        progress, usage events recorded while signed in, and links to earlier
        guest activity. Earlier guest events may remain under a random
        identifier. Deactivation stops access but leaves server records in
        place. You can{" "}
        <Link href="/privacy/request">request deletion</Link>.
      </p>
      <p>
        We keep usage events as needed to evaluate feature use and trends over
        time. We retain support, rights, transaction, and security records as
        needed to resolve requests and disputes, verify access, protect the
        Service, or meet legal obligations. Our providers keep technical logs
        under their own retention schedules.
      </p>

      <h2>7. Security</h2>
      <p>
        We use reasonable administrative, technical, and organizational
        safeguards appropriate to the nature of the information we process.
        However, no method of transmission, storage, or security is completely
        reliable. We cannot guarantee absolute security, and you should not
        submit information that is unnecessary for your request.
      </p>

      <h2>8. Your privacy choices and rights</h2>
      <p>
        Depending on where you live and subject to legal exceptions, you may
        have rights to request access to, correction of, or deletion of your
        personal information, obtain a portable copy, restrict or object to
        certain processing, withdraw consent, or appeal a denied request. You
        may also have the right to exercise these rights without discrimination.
      </p>
      <p>
        Use our <Link href="/privacy/request">privacy request form</Link> to
        tell us what you want to do. We may ask for information reasonably
        necessary to verify your identity or authority. Where authorized
        agents are permitted, we may ask for proof of authorization and
        direct verification from you. We respond within the time required by
        applicable law.
      </p>
      <p id="account">
        <strong>Account and data deletion.</strong> On iPhone with LofiRain 2.0, open
        Settings, look under Account and choose Delete Account. Confirm to
        permanently delete your account and its synced data. Earlier iPhone
        versions and some Mac versions only deactivate accounts, even if the
        Mac button says Delete Account.
        If you can’t sign in or want help deleting your data, use the{" "}
        <Link href="/privacy/request">privacy request form</Link> with your
        account email if you have one. Manage or cancel your subscription
        separately through Apple.
      </p>

      <h2>9. California disclosures</h2>
      <p>
        In the preceding 12 months, the categories of personal information we
        may have collected are identifiers (such as name, email address, account
        identifier, random app identifier, and IP address), commercial
        information (Premium subscription status), internet or other electronic
        network activity (including app usage events and listening and timer
        history), and the contents of communications you send us. We collect
        these categories from you, your device or browser, Apple, and our
        service providers. We use and disclose them for the business purposes
        described in Sections 3 and 4. We do not use or disclose sensitive
        personal information for purposes that require a right to limit under
        California law.
      </p>
      <p>
        We have not sold personal information or shared it for cross-context
        behavioral advertising in the preceding 12 months, including personal
        information of consumers we know are under 16. If the California
        Consumer Privacy Act applies to our processing, California residents may
        exercise the rights to know, access, correct, delete, and obtain
        information about collection and disclosure, as well as opt out of sale
        or sharing and limit certain uses of sensitive information. Because we
        do not currently sell or share personal information as those terms are
        defined by that law, we do not display a “Do Not Sell or Share” link.
      </p>

      <h2>10. European Economic Area, United Kingdom, and Switzerland</h2>
      <p>
        If data-protection law in the European Economic Area, United Kingdom, or
        Switzerland applies, LofiRain LLC is the controller of personal
        information described in this Policy. We process information as needed
        to provide the Service and respond to your requests, for our legitimate
        interests in securing and maintaining the Service and protecting legal
        rights, to comply with legal obligations, and with consent where
        required. We rely on your consent for optional analytics when you
        choose to share. You may object to processing based on legitimate
        interests, request restriction or portability, withdraw consent without
        affecting earlier processing, and lodge a complaint with your local
        data-protection authority. Information transferred outside your country
        will be handled using a lawful transfer mechanism where one is required.
      </p>

      <h2>11. Children’s privacy</h2>
      <p>
        The Service is not directed to children under 13, and we do not
        knowingly collect personal information from children under 13. A child
        under 13 should not submit a contact or takedown request. If you believe
        a child has provided personal information, contact us so we can review
        and delete it as required. If we learn that we collected covered
        information from a child without legally sufficient consent, we will
        take reasonable steps to delete it.
      </p>

      <h2>12. International use</h2>
      <p>
        LofiRain LLC is based in the United States. If you use the Service from
        another country, information processed through the app, website, or
        contact process may be transferred to and processed in the United States
        and other countries where our providers operate. Those countries may
        have different data-protection laws. We use legally required safeguards
        when applicable.
      </p>

      <h2>13. Changes to this Policy</h2>
      <p>
        We may update this Policy as the Service, our practices, or applicable
        law changes. We will post the revised Policy and update the date above.
        If a change materially expands how we use previously collected personal
        information, we will provide additional notice and obtain consent when
        required by law. We encourage you to review this page periodically.
      </p>

      <h2>14. Contact</h2>
      <p>
        For privacy questions, complaints, or rights requests, contact LofiRain
        LLC through our <Link href="/privacy/request">privacy request form</Link>.
      </p>
    </LegalPage>
  );
}

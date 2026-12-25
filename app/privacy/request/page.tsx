import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../legal";
import { TakedownForm } from "../../takedown/TakedownForm";

export const metadata: Metadata = {
  title: "Privacy request",
  description: "Contact LofiRain about your data or ask to withdraw consent.",
};

export default function PrivacyRequestPage() {
  return (
    <LegalPage
      title="Privacy request"
      updated="December 25, 2026"
      intro="Ask a question, withdraw consent for usage analytics, or request access, correction, or deletion of your data."
    >
      <p>
        If you have an account, use the email associated with it. If you
        listened as a guest, tell us which app and version you used. Please
        leave out passwords, payment details, and medical information.
      </p>
      <p>
        We review requests privately. Sending this form does not change
        settings on your device. <Link href="/privacy">Read the privacy policy</Link>.
      </p>
      <TakedownForm privacyOnly />
    </LegalPage>
  );
}

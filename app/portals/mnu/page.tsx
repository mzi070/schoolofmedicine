import type { Metadata } from "next";
import Link from "next/link";
import PortalSteps, { StuckBox, type Step } from "@/components/PortalSteps";
import { Tag } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Logging in to the MNU student portal",
  description:
    "Six steps from your admission letter to a working MNU student portal account — student ID, first sign in, password, module registration and results.",
};

/** An invented message for the walkthrough. The label must stay, so nobody takes it for a real one. */
function ExampleEmail() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-divider bg-surface">
      <figcaption className="bg-brand-200 px-5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-brand-900">
        Example only — not a real MNU email
      </figcaption>
      <div className="border-b border-divider px-5 py-4 text-[14px] leading-relaxed text-n600">
        <div>From: The Maldives National University (example)</div>
        <div>To: Jane Student</div>
        <div className="mt-1 text-[16px] font-bold text-n900">Your student ID</div>
      </div>
      <div className="grid gap-3 px-5 py-4 text-[15px] leading-relaxed text-n800">
        <p>Dear Jane,</p>
        <p>Welcome to the Doctor of Medicine programme. Your student ID is:</p>
        <p className="text-[20px] font-bold text-n900">s012345</p>
        <p>You will use it to sign in to the student portal.</p>
        <p>The Maldives National University</p>
      </div>
    </figure>
  );
}

const steps: Step[] = [
  {
    n: 1,
    title: "Find your student ID",
    body: "Say you have just been admitted, and an email from MNU arrives with your student ID. Check your inbox and spam folder for it, and keep it somewhere safe.",
    screenshot: "example email with a student ID",
    illustration: <ExampleEmail />,
  },
  {
    n: 2,
    title: "Open the portal",
    body: (
      <>
        With your ID ready, go to{" "}
        <a href={site.links.studentPortal} target="_blank" rel="noopener">
          selfservice.mnu.edu.mv
        </a>
        . Enter your username in the User Name box and select Next. Type the address yourself rather than
        following a link in a message you were not expecting.
      </>
    ),
    screenshot: "portal sign-in page",
    image: "/portals/mnu-2.png",
    imageSize: [1917, 942],
  },
  {
    n: 3,
    title: "First-time sign in",
    body: "Your username now shows above the password box. Enter your password and select Sign In. If you cannot get in, use Forgot Password?",
    screenshot: "sign-in form",
    image: "/portals/mnu-3.png",
  },
  {
    n: 4,
    title: "Set your own password",
    body: "Open your profile, choose the Account tab and select Change password. The same page shows your username, System ID and student email address.",
    screenshot: "account page with the Change password link",
    image: "/portals/mnu-4.png",
  },
  {
    n: 5,
    title: "Register your modules",
    body: "Open Registration in the top menu, search for the current term's classes, add them to My Schedule and select Register. Registration is only open for a set period each term, so do not leave it late.",
    screenshot: "course registration page",
    image: "/portals/mnu-5.png",
  },
  {
    n: 6,
    title: "Check email and results",
    body: "Open Grades in the top menu and pick the period and sequence to see your credits, GPA and final grades. Your student email address is your username followed by @student.mnu.edu.mv.",
    screenshot: "grade report, with grades blanked",
    image: "/portals/mnu-6.png",
  },
];

export default function MnuPortalPage() {
  return (
    <main className="mx-auto max-w-[900px] px-6 py-12">
      <Link href="/portals" className="font-semibold text-med-700 no-underline hover:underline">
        ← Portals
      </Link>
      <div className="mt-4">
        <Tag tone="brand">MNU · Step by step</Tag>
      </div>
      <h1 className="mt-4 mb-3 font-heading text-[clamp(1.9rem,5.4vw,2.75rem)] leading-[1.08] text-n900 text-pretty">
        Logging in to the MNU student portal
      </h1>
      <p className="mb-12 text-[17px] leading-relaxed text-n700">
        Six steps from your admission letter to a working account. The screenshots use a sample student;
        select one to see it full size.
      </p>

      <PortalSteps steps={steps} tone="brand" slug="mnu" />

      <StuckBox tone="med">
        <p className="mb-4 text-[16px] leading-relaxed text-med-800">
          [Who to contact — IT helpdesk name, email, phone and opening hours.]
        </p>
        <Link
          href="/portals/mohe"
          className="inline-block rounded-full border border-med-400 px-5 py-3 font-semibold text-med-900 no-underline transition-colors hover:bg-med-300 hover:no-underline"
        >
          Next: the Ministry portal →
        </Link>
      </StuckBox>
    </main>
  );
}

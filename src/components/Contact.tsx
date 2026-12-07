import { Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";
import EmailCard from "./EmailCard";
import ContactLink from "./ContactLink";
import { InstagramIcon, LinkedinIcon } from "./icons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-screen-2xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project in mind? Send me an email or reach out on any of these platforms."
        />

        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          <EmailCard />

          <div className="grid gap-4 sm:grid-cols-3">
            <ContactLink
              href="https://www.linkedin.com/in/muhammad-saif-b86173260/"
              label="LinkedIn"
              detail="Muhammad Saif"
              Icon={LinkedinIcon}
            />
            <ContactLink
              href="https://www.instagram.com/saifmemon.dev"
              label="Instagram"
              detail="@saifmemon.dev"
              Icon={InstagramIcon}
            />
            <ContactLink
              href="https://www.upwork.com/freelancers/~01e9642ba39e91a333"
              label="Upwork"
              detail="Hire me on Upwork"
              Icon={Briefcase}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

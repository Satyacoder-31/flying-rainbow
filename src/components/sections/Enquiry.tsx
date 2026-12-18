import { useRef } from "react";
import { Section, SectionHeading } from "../ui/Section";
import { useReveal } from "../../hooks/useReveal";
import { EnquiryForm } from "./EnquiryForm";

export function Enquiry() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <Section id="enquiry" bg="cream">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Enquiry"
          title="Let's Discover Your Child's Creative Potential!"
          subtitle="Every child is unique. Connect with Flying Rainbow to understand our creative learning programmes and find an appropriate learning opportunity for your child."
        />

        <div className="mx-auto mt-12 max-w-3xl" data-reveal>
          <EnquiryForm />
        </div>
      </div>
    </Section>
  );
}

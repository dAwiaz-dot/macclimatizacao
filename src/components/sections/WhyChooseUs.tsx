import { Clock, HandHeart, Building2, Award, Ruler, MessageCircleQuestion, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getContent, defaultWhyChooseUs } from "@/lib/site-content";

const icons = [Clock, HandHeart, Building2, Award, Ruler, MessageCircleQuestion, MapPin, MessageCircle];

export async function WhyChooseUs() {
  const content = await getContent("whyChooseUs", defaultWhyChooseUs);
  if (content.reasons.length === 0) return null;

  return (
    <section className="bg-mac-navy-800 py-20 sm:py-28">
      <Container>
        <SectionHeading light eyebrow={content.eyebrow} title={content.title} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {content.reasons.map((label, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={label} className="flex flex-col gap-4 bg-mac-navy-800 p-6">
                <Icon className="h-5 w-5 text-frost" aria-hidden="true" />
                <p className="font-semibold text-white">{label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

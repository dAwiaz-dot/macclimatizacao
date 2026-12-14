import { Wind, ShieldAlert, Gauge, TimerReset, Droplets } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getContent, defaultMaintenanceBenefits } from "@/lib/site-content";

const icons = [Wind, Droplets, ShieldAlert, Gauge, TimerReset, Wind];

export async function MaintenanceBenefits() {
  const content = await getContent("maintenanceBenefits", defaultMaintenanceBenefits);
  if (content.benefits.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {content.benefits.map((label, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li key={label} className="flex items-center gap-3 rounded-xl bg-ice-100 px-4 py-4">
                <Icon className="h-5 w-5 shrink-0 text-mac-sky-500" aria-hidden="true" />
                <span className="text-sm font-semibold text-mac-navy-800">{label}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuickDiagnosisTool } from "@/components/tools/QuickDiagnosisTool";
import { getDiagnosisOptions } from "@/lib/diagnosis";
import { getContent, defaultQuickDiagnosisHeader, defaultServiceArea } from "@/lib/site-content";

export async function QuickDiagnosis({ asPage = false }: { asPage?: boolean }) {
  const [header, options, area] = await Promise.all([
    getContent("quickDiagnosisHeader", defaultQuickDiagnosisHeader),
    getDiagnosisOptions(),
    getContent("serviceArea", defaultServiceArea),
  ]);
  const plain = options.map(({ id, label, whatsappMessage }) => ({ id, label, whatsappMessage }));

  return (
    <section id="diagnostico" className={asPage ? "bg-white py-14 sm:py-20" : "bg-ice-100 py-20 sm:py-28"}>
      <Container>
        {!asPage && <SectionHeading eyebrow={header.eyebrow} title={header.title} description={header.description} />}
        <div className={asPage ? "" : "mt-12"}>
          <QuickDiagnosisTool options={plain} cities={area.citiesServed} />
        </div>
      </Container>
    </section>
  );
}

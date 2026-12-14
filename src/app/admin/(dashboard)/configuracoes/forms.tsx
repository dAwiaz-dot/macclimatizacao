"use client";

import { useFormState } from "react-dom";
import { AField, FormMessage, SaveButton, Toggle } from "@/components/admin/ui";
import { updateCampaignAction, updateSeoAction, updateSettingsAction } from "./actions";
import type { CampaignContent, SeoContent, SettingsContent } from "@/lib/site-content";

const box = "space-y-5 rounded-2xl border border-ice-200 bg-white p-6";

export function CampaignForm({ content }: { content: CampaignContent }) {
  const [state, action] = useFormState(updateCampaignAction, {});
  return (
    <form action={action} className={box}>
      <Toggle name="active" defaultChecked={content.active} label="Exibir faixa de campanha no topo do site" />
      <AField label="Texto da campanha" hint="Até 160 caracteres. Só anuncie condições reais e vigentes.">
        <input name="text" maxLength={160} defaultValue={content.text} className="form-input" placeholder="Ex.: Higienização com condição especial em dezembro" />
      </AField>
      <div className="grid gap-4 sm:grid-cols-2">
        <AField label="Texto do botão">
          <input name="ctaLabel" maxLength={40} defaultValue={content.ctaLabel} className="form-input" />
        </AField>
        <AField label="Mensagem do WhatsApp" hint="Vazio = mensagem padrão.">
          <input name="whatsappMessage" maxLength={400} defaultValue={content.whatsappMessage} className="form-input" />
        </AField>
      </div>
      <div className="flex items-center gap-4"><SaveButton /><FormMessage state={state} /></div>
    </form>
  );
}

export function SettingsForm({ content }: { content: SettingsContent }) {
  const [state, action] = useFormState(updateSettingsAction, {});
  return (
    <form action={action} className={box}>
      <AField label="Horário de atendimento" hint="Uma linha por período. Vazio = não aparece no site. Preencha só com horário confirmado.">
        <textarea name="businessHours" defaultValue={content.businessHours.join("\n")} className="form-input min-h-[100px]" placeholder={"Seg. a sex.: 8h às 18h\nSábado: 8h às 12h"} />
      </AField>
      <AField label="Link do perfil no Google (avaliações)" hint="Usado no botão “Ver avaliações no Google”.">
        <input name="googleReviewsUrl" defaultValue={content.googleReviewsUrl} className="form-input" placeholder="https://…" />
      </AField>
      <div className="flex items-center gap-4"><SaveButton /><FormMessage state={state} /></div>
    </form>
  );
}

export function SeoForm({ seo, settings }: { seo: SeoContent; settings: SettingsContent }) {
  const [state, action] = useFormState(updateSeoAction, {});
  return (
    <form action={action} className="space-y-6">
      <section className={box}>
        <h2 className="font-bold text-mac-navy-800">Textos para o Google</h2>
        <AField label="Título da página inicial" hint="Até 70 caracteres.">
          <input name="homeTitle" maxLength={70} defaultValue={seo.homeTitle} className="form-input" />
        </AField>
        <AField label="Descrição da página inicial" hint="Até 170 caracteres.">
          <textarea name="homeDescription" maxLength={170} defaultValue={seo.homeDescription} className="form-input min-h-[80px]" />
        </AField>
        <AField label="Descrição da página de produtos">
          <textarea name="productsDescription" maxLength={170} defaultValue={seo.productsDescription} className="form-input min-h-[70px]" />
        </AField>
        <AField label="Descrição da página de trabalhos realizados">
          <textarea name="portfolioDescription" maxLength={170} defaultValue={seo.portfolioDescription} className="form-input min-h-[70px]" />
        </AField>
      </section>
      <section className={box}>
        <h2 className="font-bold text-mac-navy-800">Rastreamento e Search Console</h2>
        <p className="text-sm text-slate-500">São identificadores públicos (não são senhas). Os scripts só carregam depois que o visitante aceita os cookies.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <AField label="Google Analytics 4 (ID de medição)"><input name="gaId" defaultValue={settings.gaId} className="form-input" placeholder="G-XXXXXXXXXX" /></AField>
          <AField label="Google Tag Manager"><input name="gtmId" defaultValue={settings.gtmId} className="form-input" placeholder="GTM-XXXXXXX" /></AField>
          <AField label="Meta Pixel"><input name="metaPixelId" defaultValue={settings.metaPixelId} className="form-input" placeholder="Somente números" /></AField>
          <AField label="Verificação do Search Console" hint='Só o valor de content="…" da meta tag.'><input name="googleSiteVerification" defaultValue={settings.googleSiteVerification} className="form-input" /></AField>
        </div>
      </section>
      <div className="flex items-center gap-4"><SaveButton /><FormMessage state={state} /></div>
    </form>
  );
}

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHeading } from '@/components/site/section-heading'
import { FAQ_GROUPS } from '@/lib/data'

export function BuyerFaq() {
  return (
    <section id="home-buyer-faq" className="py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="FAQ" title="Questions buyers ask before ordering" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {FAQ_GROUPS.map((g) => (
            <div key={g.group}>
              <h3 className="mb-2 font-display text-lg font-bold text-primary">{g.group}</h3>
              <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-5">
                {g.items.map((item) => (
                  <AccordionItem key={item.q} value={item.q}>
                    <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">{item.q}</AccordionTrigger>
                    <AccordionContent className="leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

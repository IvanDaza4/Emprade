import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock } from "lucide-react"

export function UrgencySection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AlertTriangle className="h-16 w-16 mx-auto mb-6 text-primary-foreground" />

        <h2 className="text-3xl md:text-5xl font-black mb-6 font-[family-name:var(--font-montserrat)]">
          ¿Tu Empresa Está En Regla?
        </h2>

        <p className="text-xl mb-8 max-w-3xl mx-auto font-[family-name:var(--font-open-sans)] leading-relaxed">
          Las multas por incumplimiento pueden llegar a <strong>$500.000</strong>. No arriesgues tu negocio. Actúa ahora
          y protege tu inversión.
        </p>

        <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 mb-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-8 w-8 mr-3" />
            <span className="text-2xl font-bold font-[family-name:var(--font-montserrat)]">
              Oferta Especial - Solo Este Mes
            </span>
          </div>
          <p className="text-lg mb-6 font-[family-name:var(--font-open-sans)]">
            <strong>20% de descuento</strong> en inspección completa + plan de mantenimiento anual
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-4 font-semibold font-[family-name:var(--font-open-sans)]"
          >
            Aprovechar Oferta Ahora
          </Button>
        </div>

        <p className="text-lg font-[family-name:var(--font-open-sans)]">
          📞 <strong>(011) 4784-1421</strong> - Respuesta inmediata
        </p>
      </div>
    </section>
  )
}

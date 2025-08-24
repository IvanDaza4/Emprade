import { Card, CardContent } from "@/components/ui/card"
import { Phone, Calendar, Wrench, CheckCircle } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      icon: Phone,
      number: "01",
      title: "Contacto Inicial",
      description: "Llámanos o completa el formulario. Te asesoramos sin compromiso sobre tus necesidades específicas.",
    },
    {
      icon: Calendar,
      number: "02",
      title: "Inspección Gratuita",
      description: "Visitamos tu empresa para evaluar el estado actual y determinar los requerimientos normativos.",
    },
    {
      icon: Wrench,
      number: "03",
      title: "Implementación",
      description: "Instalamos, reparamos o mantenemos tus equipos con la máxima calidad y profesionalismo.",
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Certificación",
      description: "Entregamos toda la documentación necesaria para el cumplimiento normativo de tu empresa.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-[family-name:var(--font-montserrat)]">
            Proceso Simple y Efectivo
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-open-sans)]">
            En solo 4 pasos tu empresa estará completamente protegida y en regla
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="text-center relative overflow-hidden border-0 bg-card hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                <div className="absolute top-4 right-4 text-6xl font-black text-primary/10 font-[family-name:var(--font-montserrat)]">
                  {step.number}
                </div>
                <div className="mb-6">
                  <step.icon className="h-12 w-12 text-primary mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4 font-[family-name:var(--font-montserrat)]">
                  {step.title}
                </h3>
                <p className="text-muted-foreground font-[family-name:var(--font-open-sans)] leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

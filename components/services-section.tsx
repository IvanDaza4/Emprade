import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Flame, Wrench, FileCheck, Truck } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Flame,
      title: "Venta de Extintores",
      description:
        "Extintores certificados de todas las clases (A, B, C, D, K) con garantía total y asesoramiento técnico especializado.",
      features: [
        "Marca INGNALA certificada",
        "Todos los tipos y capacidades",
        "Asesoramiento técnico",
        "Garantía extendida",
      ],
    },
    {
      icon: Wrench,
      title: "Mantenimiento Integral",
      description:
        "Servicio completo de mantenimiento preventivo y correctivo para mantener tus equipos siempre operativos.",
      features: ["Revisiones programadas", "Recarga y pruebas", "Repuestos originales", "Certificados de servicio"],
    },
    {
      icon: FileCheck,
      title: "Cumplimiento Normativo",
      description: "Te ayudamos a cumplir con todas las normativas vigentes y obtener las certificaciones requeridas.",
      features: ["Auditorías de seguridad", "Documentación completa", "Asesoría legal", "Certificaciones oficiales"],
    },
    {
      icon: Truck,
      title: "Servicio a Domicilio",
      description: "Llevamos nuestro servicio directamente a tu empresa con equipos móviles especializados.",
      features: ["Sin costo de traslado", "Servicio en el día", "Cobertura AMBA", "Atención personalizada"],
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-[family-name:var(--font-montserrat)]">
            Servicios Profesionales
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-open-sans)]">
            Soluciones completas para mantener tu empresa protegida y en cumplimiento normativo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 bg-card">
              <CardHeader className="pb-4">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg mr-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold font-[family-name:var(--font-montserrat)]">
                    {service.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 font-[family-name:var(--font-open-sans)] leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm font-[family-name:var(--font-open-sans)]"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full font-[family-name:var(--font-open-sans)] bg-transparent">
                  Solicitar Cotización
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

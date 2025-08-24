import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Award, Clock } from "lucide-react"

export function ValueProposition() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Ahorra Hasta 40%",
      description: "En costos de mantenimiento con nuestros planes anuales de servicio integral",
    },
    {
      icon: Users,
      title: "+500 Empresas",
      description: "Confían en nosotros para mantener sus instalaciones seguras y en regla",
    },
    {
      icon: Award,
      title: "Certificación Garantizada",
      description: "Cumplimiento 100% de normativas IRAM y disposiciones municipales",
    },
    {
      icon: Clock,
      title: "Respuesta Inmediata",
      description: "Servicio de emergencia 24/7 para situaciones críticas",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-[family-name:var(--font-montserrat)]">
            ¿Por Qué Elegir EMPRADE?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-open-sans)]">
            Más de dos décadas protegiendo empresas argentinas con soluciones integrales de seguridad contra incendios
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 border-0 bg-card">
              <CardContent className="p-8">
                <div className="mb-6">
                  <benefit.icon className="h-12 w-12 text-primary mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4 font-[family-name:var(--font-montserrat)]">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground font-[family-name:var(--font-open-sans)] leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

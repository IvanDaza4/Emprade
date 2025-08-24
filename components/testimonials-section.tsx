import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Carlos Mendoza",
      company: "Grupo Empresarial San Martín",
      text: "EMPRADE nos ayudó a regularizar toda nuestra empresa en tiempo récord. Profesionales serios y confiables.",
      rating: 5,
    },
    {
      name: "María González",
      company: "Industrias Metalúrgicas SA",
      text: "El servicio de mantenimiento es excelente. Nunca más tuvimos problemas con las inspecciones municipales.",
      rating: 5,
    },
    {
      name: "Roberto Silva",
      company: "Centro Comercial Norte",
      text: "Más de 10 años trabajando con EMPRADE. Siempre cumplieron con los plazos y la calidad prometida.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-[family-name:var(--font-montserrat)]">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-open-sans)]">
            Más de 500 empresas confían en nosotros para mantener sus instalaciones seguras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 bg-card hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground mb-6 font-[family-name:var(--font-open-sans)] leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div>
                  <p className="font-bold text-card-foreground font-[family-name:var(--font-montserrat)]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
                    {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

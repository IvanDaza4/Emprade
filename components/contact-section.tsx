import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-[family-name:var(--font-montserrat)]">
            Solicita Tu Consulta Gratuita
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-open-sans)]">
            Completa el formulario y te contactaremos en menos de 2 horas para evaluar tus necesidades
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="border-0 bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-[family-name:var(--font-montserrat)]">
                Información de Contacto
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center">
                <Phone className="h-6 w-6 text-primary mr-4" />
                <div>
                  <p className="font-semibold font-[family-name:var(--font-open-sans)]">(011) 4784-1421</p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
                    Línea directa - Respuesta inmediata
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Mail className="h-6 w-6 text-primary mr-4" />
                <div>
                  <p className="font-semibold font-[family-name:var(--font-open-sans)]">info@emprade.com.ar</p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
                    Consultas y cotizaciones
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <MapPin className="h-6 w-6 text-primary mr-4" />
                <div>
                  <p className="font-semibold font-[family-name:var(--font-open-sans)]">Buenos Aires, Argentina</p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
                    Cobertura en todo AMBA
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Clock className="h-6 w-6 text-primary mr-4" />
                <div>
                  <p className="font-semibold font-[family-name:var(--font-open-sans)]">
                    Lunes a Viernes: 9:00 - 18:00
                  </p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
                    Emergencias 24/7
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-[family-name:var(--font-montserrat)]">
                Solicitar Consulta Gratuita
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Nombre completo" className="font-[family-name:var(--font-open-sans)]" />
                  <Input placeholder="Empresa" className="font-[family-name:var(--font-open-sans)]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Teléfono" className="font-[family-name:var(--font-open-sans)]" />
                  <Input placeholder="Email" type="email" className="font-[family-name:var(--font-open-sans)]" />
                </div>

                <Textarea
                  placeholder="Cuéntanos sobre tus necesidades de seguridad contra incendios..."
                  className="min-h-[120px] font-[family-name:var(--font-open-sans)]"
                />

                <Button
                  size="lg"
                  className="w-full text-lg py-4 font-semibold font-[family-name:var(--font-open-sans)]"
                >
                  Solicitar Consulta Gratuita
                </Button>

                <p className="text-sm text-muted-foreground text-center font-[family-name:var(--font-open-sans)]">
                  Te contactaremos en menos de 2 horas • Sin compromiso • Consulta 100% gratuita
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

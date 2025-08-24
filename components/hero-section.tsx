import { Button } from "@/components/ui/button"
import { Phone, Shield, CheckCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/5">
      <div className="absolute inset-0 bg-[url('/modern-fire-safety-equipment-in-professional-build.png')] bg-cover bg-center opacity-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-16 w-16 text-primary mr-4" />
            <div className="text-left">
              <h1 className="text-2xl font-black text-primary font-[family-name:var(--font-montserrat)]">EMPRADE</h1>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
                Empresa Argentina de Extintores
              </p>
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-6 font-[family-name:var(--font-montserrat)] leading-tight">
          Protege Tu Empresa
          <br />
          <span className="text-primary">Cumple La Normativa</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto font-[family-name:var(--font-open-sans)] leading-relaxed">
          Somos líderes en seguridad contra incendios con <strong>más de 20 años de experiencia</strong>. Garantizamos
          el cumplimiento normativo de tu empresa con equipos certificados y servicio profesional.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="text-lg px-8 py-4 font-semibold font-[family-name:var(--font-open-sans)]">
            <Phone className="mr-2 h-5 w-5" />
            Consulta Gratuita Ahora
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-lg px-8 py-4 font-semibold font-[family-name:var(--font-open-sans)] bg-transparent"
          >
            Ver Nuestros Servicios
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-lg p-4">
            <CheckCircle className="h-6 w-6 text-primary mr-3" />
            <span className="font-semibold font-[family-name:var(--font-open-sans)]">Certificación IRAM</span>
          </div>
          <div className="flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-lg p-4">
            <CheckCircle className="h-6 w-6 text-primary mr-3" />
            <span className="font-semibold font-[family-name:var(--font-open-sans)]">Servicio 24/7</span>
          </div>
          <div className="flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-lg p-4">
            <CheckCircle className="h-6 w-6 text-primary mr-3" />
            <span className="font-semibold font-[family-name:var(--font-open-sans)]">Garantía Total</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-lg font-semibold text-primary font-[family-name:var(--font-open-sans)]">
            📞 (011) 4784-1421
          </p>
          <p className="text-sm text-muted-foreground font-[family-name:var(--font-open-sans)]">
            Lunes a Viernes de 9 a 18 hs
          </p>
        </div>
      </div>
    </section>
  )
}

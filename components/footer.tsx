import { Shield } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Shield className="h-8 w-8 text-sidebar-primary mr-3" />
              <div>
                <h3 className="text-xl font-black text-sidebar-primary font-[family-name:var(--font-montserrat)]">
                  EMPRADE
                </h3>
                <p className="text-sm text-sidebar-foreground font-[family-name:var(--font-open-sans)]">
                  Empresa Argentina de Extintores
                </p>
              </div>
            </div>
            <p className="text-sidebar-foreground mb-4 font-[family-name:var(--font-open-sans)] leading-relaxed">
              Más de 20 años protegiendo empresas argentinas con soluciones integrales de seguridad contra incendios.
              Certificaciones IRAM y cumplimiento normativo garantizado.
            </p>
            <p className="text-sidebar-primary font-semibold font-[family-name:var(--font-open-sans)]">
              📞 (011) 4784-1421
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-[family-name:var(--font-montserrat)]">Servicios</h4>
            <ul className="space-y-2 font-[family-name:var(--font-open-sans)]">
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Venta de Extintores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Mantenimiento
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Recarga
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Certificaciones
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 font-[family-name:var(--font-montserrat)]">Empresa</h4>
            <ul className="space-y-2 font-[family-name:var(--font-open-sans)]">
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Certificaciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition-colors">
                  Emergencias 24/7
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-8 pt-8 text-center">
          <p className="text-sm text-sidebar-foreground font-[family-name:var(--font-open-sans)]">
            © 2024 EMPRADE - Empresa Argentina de Extintores. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import {
  Cpu, Award, Calendar,
  CheckCircle2, XCircle,
  Target, Eye,
  Mail, Phone, MapPin,
  ArrowRight
} from "lucide-react"
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6"

function Home() {
  const handleContactSubmit = (e) => {
    e.preventDefault()
    alert("¡Mensaje enviado con éxito! Nos contactaremos a la brevedad.")
    e.target.reset()
  }

  return (
    <>
      <Navbar />

      <main>
        {/* ── HERO ── */}
        <section id="inicio" className="hero">
          <span className="hero-tag">Tecnología &amp; Acondicionamiento</span>
          <h2>
            SportClub <br />
            <span className="text-gradient-gold">Tu mejor versión comienza hoy.</span>
          </h2>
          <p>
            Promovemos el bienestar físico y mental mediante entrenamientos deportivos
            y tecnología aplicada al seguimiento de usuarios. Alcanza tu máximo potencial
            de manera inteligente.
          </p>
          <div className="hero-buttons">
            <a href="#planes" className="btn-primary">
              Comienza Hoy <ArrowRight size={18} />
            </a>
            <a href="#sobre-el-club" className="btn-secondary">Saber más</a>
          </div>
        </section>

        {/* ── BENEFICIOS ── */}
        <section id="beneficios" className="container">
          <div className="section-title-wrapper">
            <span className="section-subtitle">¿Por qué elegirnos?</span>
            <h2 className="section-title">Nuestros Beneficios</h2>
          </div>
          <div className="benefits-grid">
            <article className="benefit-card">
              <div className="benefit-icon"><Cpu size={28} /></div>
              <h3>Tecnología Deportiva</h3>
              <p>
                Digitalizamos tu progreso con sistemas de seguimiento inteligentes
                y dashboards adaptados para registrar cada meta alcanzada.
              </p>
            </article>
            <article className="benefit-card">
              <div className="benefit-icon"><Award size={28} /></div>
              <h3>Coaches Certificados</h3>
              <p>
                Contamos con un equipo de entrenadores expertos listos para
                planificar, asesorar y motivarte en cada una de tus sesiones.
              </p>
            </article>
            <article className="benefit-card">
              <div className="benefit-icon"><Calendar size={28} /></div>
              <h3>Flexibilidad Completa</h3>
              <p>
                Diseña tu propia semana reservando clases de crossfit, yoga y
                funcional en los horarios que mejor se adapten a tu estilo de vida.
              </p>
            </article>
          </div>
        </section>

        {/* ── PLANES ── */}
        <section id="planes" className="container">
          <div className="section-title-wrapper">
            <span className="section-subtitle">Membresías</span>
            <h2 className="section-title">Planes Disponibles</h2>
          </div>
          <div className="planes-grid">
            <article className="plan-card">
              <div className="plan-header">
                <h3>Plan Básico</h3>
                <p className="plan-desc">Perfecto para iniciar tu camino físico.</p>
                <div className="plan-price">
                  <span className="monto">$15.000</span>
                  <span className="periodo">/ mes</span>
                </div>
              </div>
              <ul className="plan-features">
                <li><CheckCircle2 size={18} /> Clases grupales 2 veces/semana</li>
                <li><CheckCircle2 size={18} /> Acceso a sala de musculación</li>
                <li><CheckCircle2 size={18} /> Perfil digital básico</li>
                <li className="disabled"><XCircle size={18} /> Evaluación con Coach personal</li>
                <li className="disabled"><XCircle size={18} /> Acceso ilimitado a instalaciones</li>
              </ul>
              <Link to="/register" className="btn-plan">Elegir Plan</Link>
            </article>

            <article className="plan-card popular">
              <div className="plan-header">
                <h3>Plan Premium</h3>
                <p className="plan-desc">El balance ideal entre entrenamiento y tecnología.</p>
                <div className="plan-price">
                  <span className="monto">$30.000</span>
                  <span className="periodo">/ mes</span>
                </div>
              </div>
              <ul className="plan-features">
                <li><CheckCircle2 size={18} /> Acceso ilimitado a clases y salas</li>
                <li><CheckCircle2 size={18} /> Dashboard personal completo</li>
                <li><CheckCircle2 size={18} /> 1 Reserva prioritaria diaria</li>
                <li><CheckCircle2 size={18} /> Evaluación mensual con Coach</li>
                <li><CheckCircle2 size={18} /> Beneficios tecnológicos exclusivos</li>
              </ul>
              <Link to="/register" className="btn-plan">Elegir Plan</Link>
            </article>

            <article className="plan-card">
              <div className="plan-header">
                <h3>Plan Familiar</h3>
                <p className="plan-desc">Entrena en grupo y obtén mejores beneficios.</p>
                <div className="plan-price">
                  <span className="monto">$50.000</span>
                  <span className="periodo">/ mes</span>
                </div>
              </div>
              <ul className="plan-features">
                <li><CheckCircle2 size={18} /> Cobertura para 3 familiares</li>
                <li><CheckCircle2 size={18} /> Acceso ilimitado a instalaciones</li>
                <li><CheckCircle2 size={18} /> Dashboards independientes</li>
                <li><CheckCircle2 size={18} /> 10% Descuento en SportClub Café</li>
                <li><CheckCircle2 size={18} /> Estacionamiento gratuito preferente</li>
              </ul>
              <Link to="/register" className="btn-plan">Elegir Plan</Link>
            </article>
          </div>
        </section>

        {/* ── SOBRE EL CLUB ── */}
        <section id="sobre-el-club" className="container">
          <div className="section-title-wrapper">
            <span className="section-subtitle">Nuestra Identidad</span>
            <h2 className="section-title">Sobre SportClub</h2>
          </div>
          <div className="about-section">
            <div className="about-grid">
              <div className="about-info">
                <h3>Quiénes Somos</h3>
                <p>
                  En SportClub entendemos que el fitness no es solo esfuerzo físico,
                  sino una integración inteligente de hábitos y tecnología. Combinamos
                  modernas instalaciones físicas con un ecosistema digital que permite
                  a cada usuario, entrenador y administrador coordinar metas de forma
                  óptima y eficiente.
                </p>
                <div className="about-values">
                  <div className="value-card">
                    <h4><Target size={20} /> Misión</h4>
                    <p>
                      Promover el bienestar físico y mental mediante entrenamientos
                      deportivos y tecnología aplicada al seguimiento de usuarios.
                    </p>
                  </div>
                  <div className="value-card">
                    <h4><Eye size={20} /> Visión</h4>
                    <p>
                      Ser el club deportivo referente en innovación y transformación
                      personal a nivel regional e internacional.
                    </p>
                  </div>
                </div>
              </div>
              <div className="about-visual">
                <div className="visual-box">
                  <div className="visual-circle"></div>
                  <div className="visual-badge">
                    <h4>100%</h4>
                    <p>Compromiso y Salud</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACTO ── */}
        <section id="contacto" className="container">
          <div className="section-title-wrapper">
            <span className="section-subtitle">Contacto</span>
            <h2 className="section-title">Hablemos Hoy</h2>
          </div>
          <div className="contacto-grid">
            <div className="contacto-info">
              <h3>¿Tienes dudas? Escríbenos</h3>
              <p>
                Nuestro equipo administrativo y cuerpo de entrenadores están listos
                para asistirte y resolver cualquier consulta técnica o de planes.
              </p>
              <div className="contact-channels">
                <div className="channel">
                  <div className="channel-icon"><Mail size={22} /></div>
                  <div className="channel-details">
                    <h4>Correo Electrónico</h4>
                    <p>contacto@sportclub.cl</p>
                  </div>
                </div>
                <div className="channel">
                  <div className="channel-icon"><Phone size={22} /></div>
                  <div className="channel-details">
                    <h4>Llámanos</h4>
                    <p>+56 9 1234 5678</p>
                  </div>
                </div>
                <div className="channel">
                  <div className="channel-icon"><MapPin size={22} /></div>
                  <div className="channel-details">
                    <h4>Dirección Principal</h4>
                    <p>Av. Balmaceda, La Serena</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contacto-form">
              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label htmlFor="nombre-contacto">Nombre</label>
                  <input type="text" id="nombre-contacto" className="form-input" placeholder="Ej. Juan Pérez" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email-contacto">Correo Electrónico</label>
                  <input type="email" id="email-contacto" className="form-input" placeholder="juan@correo.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="mensaje-contacto">Mensaje</label>
                  <textarea id="mensaje-contacto" className="form-input" rows={4} placeholder="Escribe tu consulta aquí..." style={{ resize: "none" }} required></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h4>SportClub</h4>
              <p>
                Potenciando tu bienestar con la mejor combinación de deporte,
                tecnología y guía profesional.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon"><FaInstagram size={18} /></a>
                <a href="#" className="social-icon"><FaFacebookF size={18} /></a>
                <a href="#" className="social-icon"><FaXTwitter size={18} /></a>
              </div>
            </div>
            <div className="footer-nav-col">
              <h5>Navegación</h5>
              <ul className="footer-nav-links">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#beneficios">Beneficios</a></li>
                <li><a href="#planes">Planes</a></li>
                <li><a href="#sobre-el-club">Sobre el Club</a></li>
                <li><a href="#contacto">Contacto</a></li>
              </ul>
            </div>
            <div className="footer-nav-col">
              <h5>Acceso</h5>
              <ul className="footer-nav-links">
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Crear cuenta</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 SportClub. Todos los derechos reservados.</p>
            <p>Tu mejor versión comienza hoy.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Home

import './Caracteristicas.css'

function Caracteristicas() {
  const features = [
    {
      id: 1,
      title: 'Calidad Garantizada',
      description: 'Trabajamos con los más altos estándares de calidad para asegurar tu satisfacción  en cada proyecto.'
    },
    {
      id: 2,
      title: 'Atención al Cliente',
      description: 'Cada cliente es único para nosotros. Ofrecemos un servicio personalizado que se adapta a tus necesidades.'
    },
    {
      id: 3,
      title: 'Innovación',
      description: 'Usamos las últimas tendencias y tecnologías para darte soluciones prácticas y actuales.'
    },
    {
      id: 4,
      title: 'Compromiso Total',
      description: 'Tu éxito es nuestro éxito. Nos comprometemos al 100% con cada proyecto.'
    }
  ]

  return (
    <section className="caracteristicas">
      <div className="container">
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Caracteristicas

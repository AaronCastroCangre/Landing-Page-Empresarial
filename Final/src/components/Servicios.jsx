import './Servicios.css'

function Servicios() {
  const services = [
    {
      id: 1,
      image: '/gato.jpg',
      title: 'Desarrollo Web',
      description: 'Creamos sitios web modernos y funcionales adaptados a tus necesidades'
    },
    {
      id: 2,
      image: '/perrito.jpg',
      title: 'Consultoría Digital',
      description: 'Te asesoramos para llevar tu negocio al siguiente nivel'
    },
    {
      id: 3,
      image: '/qtal2.jpg',
      title: 'Marketing Online',
      description: 'Estrategias efectivas para impulsar tu presencia y desarrollo'
    }
  ]

  return (
    <section className="servicios">
      <div className="container">
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <img src={service.image} alt={service.title} />
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Servicios

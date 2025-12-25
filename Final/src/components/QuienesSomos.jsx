import './QuienesSomos.css'

function QuienesSomos() {
  return (
    <section className="quienes-somos">
      <div className="container">
        <h2 className="section-title">¿Quiénes Somos?</h2>
        <div className="content-wrapper">
          <div className="image-container">
            <img 
              src="/zzz.jpg"
              alt="Quienes somos"
              className="about-image"
            />
          </div>
          <div className="text-container">
            <p>
              Somos una empresa comprometida con la excelencia y la innovación. 
              Desde nuestros inicios, hemos trabajado incansablemente para ofrecer 
              soluciones de alta calidad que satisfagan las necesidades de nuestros clientes.
            </p>
            <p>
              Nuestro equipo está conformado por profesionales apasionados que 
              dedican su experiencia y conocimiento para llevar cada proyecto al éxito. 
            </p>
            <p>
              Con años de experiencia en el mercado, nos hemos convertido en líderes 
              en nuestra industria, siempre manteniendo nuestros valores fundamentales 
              y nuestro compromiso con la satisfacción del cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuienesSomos

import Carousel from 'react-bootstrap/Carousel'
import './Hero.css'


function Hero() {
  return (
    <section className="hero-section">
      <Carousel>
        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              className="d-block w-100"
              src="/city.jpg"  
              alt="Primera imagen"
            />
          </div>
          <Carousel.Caption>
            <h3>Bienvenido a Nuestro Sitio</h3>
            <p>Ofrecemos las mejores soluciones para tu negocio</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              className="d-block w-100"
              src="/puente.jpg"
              alt="Segunda imagen"
            />
          </div>
          <Carousel.Caption>
            <h3>Innovación y Calidad</h3>
            <p>Comprometidos con la excelencia</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-image-container">
            <img
              className="d-block w-100"
              src="/montaña.jpg"
              alt="Tercera imagen"
            />
          </div>
          <Carousel.Caption>
            <h3>Tu Éxito es Nuestro Objetivo</h3>
            <p>Trabajamos para hacer realidad tus proyectos</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </section>
  )
}

export default Hero

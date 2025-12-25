import { useState } from 'react'
import './Contacto.css'

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    numero: '',
    necesidad: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Formulario enviado (solo visual)')
    console.log(formData)
  }

  return (
    <section className="contacto">
      <div className="container">
        <div className="contacto-wrapper">
          <div className="contacto-info">
            <h2>Contáctanos</h2>
            <p>
              Estamos aquí para ayudarte. Si tienes alguna pregunta o necesitas 
              más información sobre nuestros servicios, no dudes en contactarnos.
            </p>
            <p>
              Completa el formulario y nos pondremos en contacto contigo lo 
              antes posible.
            </p>
          </div>

            
          
          <div className="contacto-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="apellido">Apellido</label>
                <input
                  type="text"
                  id="apellido"
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="correo">Correo</label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="numero">Número</label>
                <input
                  type="tel"
                  id="numero"
                  name="numero"
                  value={formData.numero}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="necesidad">¿Qué necesita?</label>
                <textarea
                  id="necesidad"
                  name="necesidad"
                  rows="4"
                  value={formData.necesidad}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-submit">Enviar</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacto

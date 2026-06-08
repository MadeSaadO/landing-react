import { useState } from 'react'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!form.email.trim()) {
      newErrors.email = 'El email es obligatorio'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'El email no es válido'
    }
    if (!form.message.trim()) newErrors.message = 'El mensaje es obligatorio'
    return newErrors
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
    } else {
      setSuccess(true)
      setForm({ name: '', email: '', message: '' })
      setErrors({})
    }
  }

  return (
    <section className="contact" id="contact">
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          value={form.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-msg">{errors.name}</span>}

        <input
          type="text"
          name="email"
          placeholder="Tu email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
        />
        {errors.email && <span className="error-msg">{errors.email}</span>}

        <textarea
          name="message"
          placeholder="Tu mensaje"
          rows="5"
          value={form.message}
          onChange={handleChange}
          className={errors.message ? 'error' : ''}
        />
        {errors.message && <span className="error-msg">{errors.message}</span>}

        <button type="submit" className="btn">Enviar mensaje</button>

        {success && <p className="success-msg">¡Mensaje enviado correctamente!</p>}
      </form>
    </section>
  )
}

export default ContactForm

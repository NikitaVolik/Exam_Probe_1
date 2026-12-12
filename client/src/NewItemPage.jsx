import { useState } from "react";
import { api } from "./api.js";

export default function NewItemPage() {
  const [form, setForm] = useState({
    title: '',
    car_class: '',
    car_body: '',
    start_date: '',
    start_time: '',
    delivery_method: '',
    payment_method: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setMessage('')
    
    try {
      const data = await api('/items', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      setForm({
        title: '',
        car_class: '',
        car_body: '',
        start_date: '',
        start_time: '',
        delivery_method: '',
        payment_method: ''
      })
      setMessage(`${data.message}. Номер: ${data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (message) {
    return (
      <section className="card stack">
        <h1>Заказ оформлен</h1>
        <p role="status">{message}</p>
        <button type="button" className="btn" onClick={() => window.location.assign("/account")}>Мои заказы</button>
      </section>
    )
  }

  return (
    <>
      <h1>Новый заказ</h1>
      <form className="card stack" onSubmit={submit}>
        <label className="field">
          <span>Автомобиль</span>
          <input
            name="title"
            value={form.title}
            onChange={change}
            required
            maxLength={150}
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Класс</span>
          <select
            name="car_class"
            value={form.car_class}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите класс</option>
            <option value="Эконом">Эконом</option>
            <option value="Комфорт">Комфорт</option>
            <option value="Бизнес">Бизнес</option>
          </select>
        </label>
        <label className="field">
          <span>Кузов</span>
          <select
            name="car_body"
            value={form.car_body}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите кузов</option>
            <option value="Седан">Седан</option>
            <option value="Хэтчбек">Хэтчбек</option>
            <option value="Кроссовер">Кроссовер</option>
            <option value="Минивэн">Минивэн</option>
          </select>
        </label>
        <label className="field">
          <span>Дата начала аренды</span>
          <input
            name="start_date"
            value={form.start_date}
            onChange={change}
            required
            maxLength={10}
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Время начала аренды</span>
          <input
            name="start_time"
            value={form.start_time}
            onChange={change}
            required
            maxLength={5}
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Способ получения</span>
          <select
            name="delivery_method"
            value={form.delivery_method}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите способ получения</option>
            <option value="Самовывоз из пункта выдачи">Самовывоз из пункта выдачи</option>
            <option value="Доставка по адресу">Доставка по адресу</option>
          </select>
        </label>
        <label className="field">
          <span>Способ оплаты</span>
          <select
            name="payment_method"
            value={form.payment_method}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите способ оплаты</option>
            <option value="При получении">При получении</option>
            <option value="Переводом по СБП">Переводом по СБП</option>
          </select>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-message" role="status">{message} <a href="/account">Мои заказы</a></p>}
        <button className="btn" disabled={saving}>
          {saving ? "Сохранение.." : "Добавить"}
        </button>
      </form>
    </>
  )
}
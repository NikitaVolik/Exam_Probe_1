import { useEffect, useState } from "react";
import { api } from "./api.js";
import { statuses } from "./statuses.js";
import ItemCard from "./ItemCard.jsx";

export default function AdminPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [carClass, setCarClass] = useState('')
  const [startDate, setStartDate] = useState('')
  const [savingId, setSavingId] = useState(null)

  useEffect(() => {
    let active = true

    api('/admin/items').then(data => { if (active) setItems(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    
    return () => {
      active = false
    }
  }, [])

  const selectedDate = startDate ? startDate.split('-').reverse().join('.') : ''
  const filtered = items.filter(item => (!status || item.status === status) && (!carClass || item.car_class === carClass) && (!selectedDate || item.start_date === selectedDate))

  async function saveStatus(id, nextStatus) {
    if (savingId !== null) return

    setSavingId(id)
    setError('')
    setMessage('')
    
    try {
      await api(`/admin/items/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus })
      })

      setItems(current => current.map(item => item.id == id ? { ...item, status: nextStatus } : item))
      setMessage(`Статус заказа № ${id} сохранён`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSavingId(null)
    }
  }

  return (
    <>
      <h1>Администратор</h1>
      <div className="card row">
        <label className="field">
          <span>Фильтр по статусу</span>
          <select
            value={status}
            onChange={event => {
              setStatus(event.target.value)
            }}
          >
            <option value="">Все статусы</option>
            {statuses.map(status => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Фильтр по классу машины</span>
          <select
            value={carClass}
            onChange={event => {
              setCarClass(event.target.value)
            }}
          >
            <option value="">Все классы машины</option>
            <option value="Эконом">Эконом</option>
            <option value="Комфорт">Комфорт</option>
            <option value="Бизнес">Бизнес</option>
          </select>
        </label>
        <label className="field">
          <span>Фильтр по дате</span>
          <input
            value={startDate}
            onChange={event => {
              setStartDate(event.target.value)
            }}
          />
        </label>
        <a href="/admin">Обновить список</a>
      </div>

      {loading && <p>Загрузка...</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {message && 
        <div className="notice row" role="status">
          <span>{message}</span>
          <button type="button" className="btn" onClick={() => setMessage('')}>
            Закрыть
          </button>
        </div>
      }

      {!loading && !error && filtered.length === 0 && (
        <p>Заказов не найдено</p>
      )}

      <div className="grid cols-2">
        {filtered.map(item => (
          <ItemCard key={item.id} item={item}>
            <h2>Заказ № {item.id}</h2>
            <h3>{item.title}</h3>
            <p>Пользователь: {item.login}</p>
            <p>Класс: {item.car_class}</p>
            <p>Кузов: {item.car_body}</p>
            <p>Дата начала аренды: {item.start_date}</p>
            <p>Время начала аренды: {item.start_time}</p>
            <p>Способ получения: {item.delivery_method}</p>
            <div className="stack">
              <span>Статус (сохраняется сразу)</span>
              <div className="status-options" role="group" aria-label={'Статус заказа № ' + item.id}>
                {statuses.map(option => (
                  <button
                    type="button"
                    className="status-option"
                    key={option.value}
                    aria-pressed={option.value === item.status}
                    disabled={savingId !== null || option.value === item.status}
                    onClick={() => saveStatus(item.id, option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </ItemCard>
        ))}
      </div>
    </>
  )
}

import { useState } from 'react';

const emptyForm = {
  routeNumber: '',
  startStop: '',
  startDate: '',
  travelTime: '',
  transportType: '',
  weekend: false
};

function TransportForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.routeNumber.trim() === '') {
      setError('Вкажіть номер маршруту');
      return;
    }

    if (form.startStop.trim() === '') {
      setError('Вкажіть початкову зупинку');
      return;
    }

    if (form.startDate === '') {
      setError('Вкажіть дату введення');
      return;
    }

    if (Number(form.travelTime) <= 0 || form.travelTime === '') {
      setError('Час у дорозі має бути більшим за 0');
      return;
    }

    if (form.transportType === '') {
      setError('Оберіть тип транспорту');
      return;
    }

    setError('');
    onAdd(form);
    setForm(emptyForm);
  }

  return (
    <section id="add">
      <h2>Додати маршрут</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="routeNumber">Номер маршруту</label>
        <input
          type="text"
          id="routeNumber"
          name="routeNumber"
          value={form.routeNumber}
          onChange={handleChange}
        />

        <label htmlFor="startStop">Початкова зупинка</label>
        <input
          type="text"
          id="startStop"
          name="startStop"
          value={form.startStop}
          onChange={handleChange}
        />

        <label htmlFor="startDate">Дата введення</label>
        <input
          type="date"
          id="startDate"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
        />

        <label htmlFor="travelTime">Час у дорозі (хв)</label>
        <input
          type="number"
          id="travelTime"
          name="travelTime"
          value={form.travelTime}
          onChange={handleChange}
        />

        <label htmlFor="transportType">Тип транспорту</label>
        <select
          id="transportType"
          name="transportType"
          value={form.transportType}
          onChange={handleChange}
        >
          <option value="">Оберіть тип транспорту</option>
          <option value="Автобус">Автобус</option>
          <option value="Трамвай">Трамвай</option>
          <option value="Тролейбус">Тролейбус</option>
        </select>

        <label htmlFor="weekend">
          <input
            type="checkbox"
            id="weekend"
            name="weekend"
            checked={form.weekend}
            onChange={handleChange}
          />
          Працює у вихідні
        </label>

        <button type="submit" className="btn">Додати маршрут</button>

        {error && <p className="error">{error}</p>}
      </form>
    </section>
  );
}

export default TransportForm;

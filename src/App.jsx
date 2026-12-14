import { useState, useEffect } from 'react';
import './App.css';
import { getItems, createItem, deleteItem } from './api.js';
import Header from './components/Header.jsx';
import TransportForm from './components/TransportForm.jsx';
import TransportTable from './components/TransportTable.jsx';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadItems() {
      try {
        const data = await getItems();
        setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  async function addRoute(form) {
    setError('');

    try {
      const newItem = await createItem({
        ...form,
        travelTime: Number(form.travelTime)
      });

      setItems([...items, newItem]);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function removeRoute(id) {
    setError('');

    try {
      await deleteItem(id);
      setItems(items.filter(item => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <Header />

      <main className="container">
        <section className="section">
          <h2>Міський транспорт Львова</h2>
          <p>
            Міський транспорт забезпечує перевезення пасажирів
            у межах міста та поєднує різні райони Львова.
          </p>

          <div className="transport-images">
            <figure>
              <img src="/images/tram.jpg" alt="Міський трамвай у Львові" />
              <figcaption>Міський трамвай у Львові</figcaption>
            </figure>

            <figure>
              <img src="/images/transport.jpg" alt="Міський транспорт Львова" />
              <figcaption>Міський транспорт Львова</figcaption>
            </figure>
          </div>
        </section>

        {loading && <p>Завантаження...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && (
          <>
            <TransportForm onAdd={addRoute} />

            {items.length === 0 ? (
              <p>Маршрутів немає</p>
            ) : (
              <TransportTable items={items} onDelete={removeRoute} />
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>Міський транспорт Львова,</p>
        <p>2026</p>
      </footer>
    </>
  );
}

export default App;

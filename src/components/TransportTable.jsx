import TransportRow from './TransportRow.jsx';

function TransportTable({ items, onDelete }) {
  return (
    <section id="catalog">
      <h2>Список маршрутів</h2>

      <table>
        <thead>
          <tr>
            <th>Номер маршруту</th>
            <th>Початкова зупинка</th>
            <th>Дата введення</th>
            <th>Час у дорозі</th>
            <th>Тип транспорту</th>
            <th>Працює у вихідні</th>
            <th>Дія</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <TransportRow
              key={item.id}
              item={item}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default TransportTable;

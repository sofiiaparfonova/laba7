function TransportRow({ item, onDelete }) {
  return (
    <tr>
      <td>{item.routeNumber}</td>
      <td>{item.startStop}</td>
      <td>{item.startDate}</td>
      <td>{item.travelTime}</td>
      <td>{item.transportType}</td>
      <td>{item.weekend ? 'Так' : 'Ні'}</td>
      <td>
        <button
          type="button" 
          className="btn btn-delete"
          onClick={() => onDelete(item.id)}
        >
          Видалити
        </button>
      </td>
    </tr>
  );
}

export default TransportRow;

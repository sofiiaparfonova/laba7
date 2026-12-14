export async function getItems() {
  const response = await fetch('/api/items');

  if (!response.ok) {
    throw new Error('Не вдалося отримати список маршрутів');
  }

  return response.json();
}

export async function createItem(item) {
  const response = await fetch('/api/items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(item)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Не вдалося додати маршрут');
  }

  return data;
}

export async function deleteItem(id) {
  const response = await fetch('/api/items/' + id, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Не вдалося видалити маршрут');
  }
}

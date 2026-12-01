
export const API_URL = (import.meta.env.VITE_API_URL || 'https://pick-places-backend.onrender.com').replace(/\/+$/, '');

export async function fetchAvailablePlaces() {
  const response = await fetch(`${API_URL}/places`);
  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to fetch places');
  }

  return resData.places;
}

export async function fetchUserPlaces(id) {
  const response = await fetch(`${API_URL}/user-places/${id}`);
  const resData = await response.json();
  if (!response.ok) {
    throw new Error('Failed to fetch user places');
  }
  return resData.places;
}

export async function updateUserPlaces(places, id) {
  const response = await fetch(`${API_URL}/user-places/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ places }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to update user data.');
  }

  return resData.message;
}

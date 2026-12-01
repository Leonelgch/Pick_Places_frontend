import { useRef, useState, useCallback, useEffect } from "react";

import Places from "./components/Places.jsx";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.jsx";
import { fetchUserPlaces, updateUserPlaces } from "./http.js";
import Error from "./components/Error.jsx";
import Usuarios from "./components/Usuarios.jsx";

function App() {
  const selectedPlace = useRef();

  const USERS_PLACES = {
    id_1: { username: "Juan Perez", preferences: [] },
    id_2: { username: "Maria Rosa", preferences: [] },
    id_3: { username: "Lionel Messi", preferences: [] },
  };

  const [userPlaces, setUserPlaces] = useState(USERS_PLACES);
  const [selectedUser, setSelectedUser] = useState();
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();
  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    async function fetchPlaces() {
      if (!selectedUser) return;
      setIsFetching(true);
      try {
        const places = await fetchUserPlaces(selectedUser);
        setUserPlaces((prev) => ({
          ...prev,
          [selectedUser]: { ...prev[selectedUser], preferences: places },
        }));
      } catch (error) {
        setError({ message: error.message || "Failed to fetch user places." });
      }
      setIsFetching(false);
    }

    if (selectedUser) fetchPlaces();
  }, [selectedUser]);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    if (!selectedUser) return;
    const preferences = userPlaces[selectedUser].preferences;
    if (preferences.some((place) => place.id === selectedPlace.id)) {
      setErrorUpdatingPlaces({
        message: "The place is already in your collection.",
      });
      return;
    }
    const newPreferences = [...preferences, selectedPlace];

    setUserPlaces((prev) => ({
      ...prev,
      [selectedUser]: { ...prev[selectedUser], preferences: newPreferences },
    }));

    try {
      await updateUserPlaces(newPreferences, selectedUser);
    } catch (error) {
      setUserPlaces((prev) => ({
        ...prev,
        [selectedUser]: {
          ...prev[selectedUser],
          preferences: preferences,
        },
      }));
      setErrorUpdatingPlaces({
        message: error.message || "Failed to update places.",
      });
    }
  }

  const handleRemovePlace = useCallback(
    async function handleRemovePlace() {
      if (!selectedUser) return;

      const preferences = userPlaces[selectedUser].preferences;
      const newPreferences = preferences.filter(
        (place) => place.id !== selectedPlace.current.id,
      );

      setUserPlaces((prev) => ({
        ...prev,
        [selectedUser]: { ...prev[selectedUser], preferences: newPreferences },
      }));

      try {
        await updateUserPlaces(newPreferences, selectedUser);
      } catch (error) {
        // rollback: restaura solo las preferencias de ese usuario
        setUserPlaces((prev) => ({
          ...prev,
          [selectedUser]: {
            ...prev[selectedUser],
            preferences: preferences,
          },
        }));
        setErrorUpdatingPlaces({
          message: error.message || "Failed to delete place.",
        });
      }

      setModalIsOpen(false);
    },
    [userPlaces, selectedUser],
  );

  function handleError() {
    setErrorUpdatingPlaces(null);
  }

  return (
    <>
      <Modal open={errorUpdatingPlaces} onClose={handleError}>
        {errorUpdatingPlaces && (
          <Error
            title="An error occurred!"
            message={errorUpdatingPlaces.message}
            onConfirm={handleError}
          />
        )}
      </Modal>

      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        {error && <Error title="An error occurred!" message={error.message} />}
        {!error && (
          <section>
            <ul className="users"> 
              {Object.keys(userPlaces).map((id) => (
                <Usuarios
                  key={id}
                  id={id}
                  username={userPlaces[id].username}
                  isSelected={selectedUser === id}
                  onSelectUser={setSelectedUser}
                />
              ))}
            </ul>
            <Places
              title={selectedUser ? `${userPlaces[selectedUser].username}'s preferences`  : "Select your username"}
              fallbackText={selectedUser ? "Select the places you would like to visit below."  : null}
              isLoading={isFetching}
              loadingText="Fetching your places..."
              places={selectedUser ? userPlaces[selectedUser].preferences : []}
              onSelectPlace={handleStartRemovePlace}
            />
          </section>
        )}
        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;

# React_Assignment_2

Repositorio frontend del assignment 2: Pagina de Pick-Places con React
# COMPONENTE Usuarios

Propiedades ==> id, onSelectUser, isSelected, username.

Funcionalidades ==> Renderiza una lista de usuarios en botones que si son clickeados envian su id a onSelectUser

# COMPONENTE App

Ahora la variable de estado userPlaces usa un objeto que en su key id contiene el username y sus preferencias de places.
Mediante una nueva variable de estado selectedUser se podra saber a que usuario referirse para manejar los fetchs.

En el return ahora esta ultima variable se setea cada vez que el usuario activa su onClick con su id. Ademas el componente Places
en su propiedad places solo renderiza las preferencias segun el selectUser que este activo.

# http.js
Las funciones fetchUserPlaces y updateUserPlaces reciben el id de los usuarios.




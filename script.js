document.getElementById("btn-user").addEventListener("click", async () => {
  try {
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    const user = data.results[0];

    // Datos del usuario
    document.getElementById("user-img").src = user.picture.large;
    document.getElementById("user-name").textContent = `${user.name.first} ${user.name.last}`;
    document.getElementById("user-country").textContent = user.location.country;

    // Mostrar tarjeta
    document.getElementById("user-card").classList.remove("hidden");
  } catch (error) {
    alert("Error al obtener datos de la API");
    console.error(error);
  }
});
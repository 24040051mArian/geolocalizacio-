// Verificar si el navegador soporta geolocalización
if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            // Crear el mapa centrado en tu ubicación
            const map = L.map("map").setView([lat, lon], 16);

            // Cargar el mapa
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "&copy; OpenStreetMap contributors",
            }).addTo(map);

            // Marcador en tu ubicación
            L.marker([lat, lon])
                .addTo(map)
                .bindPopup("📍 Estás aquí")
                .openPopup();
        },

        function (error) {
            alert("No se pudo obtener tu ubicación 😢");
            console.error(error);
        }
    );

} else {
    alert("Tu navegador no soporta geolocalización");
}

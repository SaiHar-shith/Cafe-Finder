const map = L.map('map').setView([17.3850, 78.4867], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let cafeMarkers = {};

navigator.geolocation.getCurrentPosition(pos => {
  const { latitude, longitude } = pos.coords;
  map.setView([latitude, longitude], 14);
  L.marker([latitude, longitude]).addTo(map).bindPopup("You are here!").openPopup();
});

fetch("cafes.json")
  .then(res => res.json())
  .then(cafes => {
    const listDiv = document.getElementById("cafe-list");
    cafes.forEach(cafe => {
      const marker = L.marker([cafe.lat, cafe.lng]).addTo(map).bindPopup(`<b>${cafe.name}</b>`);
      cafeMarkers[cafe.name] = marker;
      const cafeItem = document.createElement("div");
      cafeItem.className = "cafe-item";
      cafeItem.textContent = cafe.name;
      cafeItem.addEventListener("click", () => {
        map.setView([cafe.lat, cafe.lng], 16);
        marker.openPopup();
      });
      listDiv.appendChild(cafeItem);
    });
  });

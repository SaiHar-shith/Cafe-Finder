# Cafe-Finder
Cafe Finder Map is an interactive web app that uses Leaflet.js to display cafes in Hyderabad from a static JSON file. It shows the user's location and allows them to explore cafes by clicking markers on the map or selecting from a list, which pans the map to the chosen location. The app features a clean, modern card-style UI.
Setup & Run Locally

Clone the repository

git clone <YOUR_REPO_LINK>
cd <REPO_FOLDER>


Start a local server

Option 1: VS Code Live Server

Open the project folder in VS Code.

Right-click index.html → Open with Live Server.

Option 2: Python HTTP server

# Python 3
python -m http.server 8000


Open your browser at: http://localhost:8000

Option 3: Node.js http-server

npm install -g http-server
http-server


Then open http://localhost:8080

The map will load, centered on Hyderabad by default, and show cafe markers.

Allow browser location access to center the map on your current location.

Test Cases

The primary testable feature is the JSON parsing and rendering of cafe markers.

Open the browser console (F12 → Console) and check that all cafes from cafes.json are loaded and markers appear on the map.

Clicking on a cafe in the list should pan to its marker and open its popup.

Optional: unit tests can be written using Jest or similar frameworks to verify JSON parsing.

Assumptions & Design Choices

The app uses a static JSON file (cafes.json) containing cafe names and coordinates.

Leaflet.js is used for mapping with OpenStreetMap tiles for a free and easy setup.

Default map location is Hyderabad (17.3850, 78.4867).

If geolocation permission is denied, the map stays centered on Hyderabad.

The cafe list is interactive: clicking a cafe pans the map and opens its popup.

CSS is designed with a modern card-style UI, hover effects, and active cafe highlight.

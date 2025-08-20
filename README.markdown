# Solar System Simulation

This project is a 3D solar system simulation built with Three.js, featuring the Sun and eight planets (Mercury to Neptune) with real-time orbit speed control, pause/resume functionality, background stars, and a dark/light mode toggle. The web page is mobile-responsive and uses pure JavaScript for animations.

## Features
- **3D Solar System**: Sun at the center with eight planets orbiting realistically, with increased planet sizes for better visibility.
- **Speed Control**: Sliders to adjust each planet's orbital speed in real-time.
- **Bonus Features**:
  - Pause/Resume animation button.
  - Background stars for a space-like environment.
  - Dark/Light mode toggle for UI.
- **Responsive Design**: Works on desktop and mobile devices.
- **Lighting**: Point light from the Sun and ambient light for visibility.
- **Animation**: Uses `THREE.Clock` and `requestAnimationFrame` for smooth orbits.

## Setup Instructions
1. **Clone or Unzip the Project**:
   - Unzip the provided `YourName.zip` file or clone the repository.
2. **Serve the Files**:
   - Use a local server (e.g., VS Code Live Server, or run `npx http-server` in the project directory) to serve `index.html`, `styles.css`, and `script.js`.
   - Ensure all files are in the same directory.
3. **Access the Page**:
   - Open your browser and navigate to the served URL (e.g., `http://localhost:8080`).
4. **Interact**:
   - Use the sliders to adjust planet speeds.
   - Click "Pause/Resume" to control animation.
   - Click "Toggle Theme" for dark/light mode.

## Dependencies
- **Three.js**: Loaded via CDN (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`).
- No additional installations required.

## File Structure
- `index.html`: Main HTML file with structure and links to CSS and JavaScript.
- `styles.css`: CSS for styling the page and controls.
- `script.js`: JavaScript for Three.js scene, planet animations, and controls.
- `README.md`: This file with setup and project details.

## Demo Video Instructions
To create the demo video (2–3 minutes):
1. **Record the Simulation**:
   - Show the 3D solar system with larger planets orbiting.
   - Demonstrate speed control by adjusting sliders for a few planets.
2. **Explain the Code**:
   - Walk through the files:
     - `index.html`: HTML structure and script imports.
     - `styles.css`: Styling for responsiveness and theme toggle.
     - `script.js`: Scene setup, planet creation, orbit animation, and controls.
   - Highlight the increased planet sizes in the `planets` array.
3. **Show the Folder**:
   - Display the project folder with `index.html`, `styles.css`, `script.js`, and `README.md`.
4. **Use Voice**:
   - Narrate the explanation for clarity.
5. **Save and Include**:
   - Save the video as `YourName_Demo.mp4` and include it in the submission zip.

## NotesBeg
- Planet sizes are doubled (e.g., Earth radius from 1 to 2) for better visibility.
- Uses `MeshPhongMaterial` for realistic lighting on planets.
- Orbital paths use `Math.cos` and `Math.sin` for elliptical motion.
- Canvas resizes dynamically with `window.addEventListener('resize')`.

## Troubleshooting
- **Blank Canvas**: Ensure all files are served correctly and check the browser console for errors (e.g., missing `styles.css` or `script.js`).
- **Performance Issues**: Test on a modern browser (Chrome, Firefox, Edge) with hardware acceleration enabled.
- **Mobile Issues**: Verify the viewport meta tag in `index.html` for responsiveness.

For any questions, refer to the Three.js documentation or contact the assignment coordinator.
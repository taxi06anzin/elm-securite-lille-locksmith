import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root")!;

// react-snap capture le DOM d’un rendu client, pas un rendu serveur React.
// Conserver ce HTML jusqu’au démarrage, puis monter l’app sans hydratation
// hasardeuse de la capture (les séparateurs de nœuds texte sont absents).
createRoot(rootElement).render(<App />);

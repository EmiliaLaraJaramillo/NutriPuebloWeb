// src/components/AlimentosCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";



// =======================
//  DESCRIPCIONES CULTURALES
// =======================
const descripcionesPorCategoria = {
  cereales:
    "Granos andinos que sostienen la alimentación diaria de las familias de Cruz Loma.",
  tuberculos:
    "Raíces que nacen en los suelos fríos y acompañan sopas, caldos y asados comunitarios.",
  leguminosas:
    "Proteínas vegetales presentes en las mingas y en las comidas de domingo.",
  frutas:
    "Frutas propias de los Andes, usadas en coladas, jugos y festividades locales.",
  frutos_secos:
    "Semillas y frutos que acompañan coladas, panes y preparaciones caseras.",
  verduras:
    "Verduras frescas que nacen de las chacras y completan el plato cotidiano.",
  hierbas:
    "Hierbas aromáticas y medicinales usadas por las familias de Cruz Loma.",
  preparaciones:
    "Preparaciones y bebidas que guardan la memoria culinaria del territorio.",
  default: "Alimento presente en la memoria y cocina tradicional.",
};

// =======================
//  IMÁGENES LOCALES (FALLBACK)
// =======================
const imagenesLocales = {
  camote: "/alimentos/camote.jpg",
  manzana: "/alimentos/manzana.jpg",
  cacao: "/alimentos/cacao.jpg",
  mora: "/alimentos/mora.jpg",
};

const AlimentosCard = ({ alimento }) => {
  const navigate = useNavigate();

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL ||
    "https://apivitalandina.puceecoexplora.com";

  // =======================
  //  RESOLUCIÓN SEGURA DE IMAGEN
  // =======================
  const nombreKey = (alimento?.nombre || "").toLowerCase().trim();
  const imagenFallback = imagenesLocales[nombreKey];

  let imagenUrl = null;

  if (typeof alimento?.imagen_url === "string" && alimento.imagen_url.trim() !== "") {
    const ruta = alimento.imagen_url.trim();

    if (ruta.startsWith("http")) {
      // URL completa desde la API
      imagenUrl = ruta;
    } else if (ruta.startsWith("/alimentos/")) {
      // Imagen estática del frontend
      imagenUrl = ruta;
    } else {
      // Ruta relativa servida por el backend
      imagenUrl = `${backendUrl}${ruta}`;
    }
  } else if (imagenFallback) {
    // Fallback local si la API manda null
    imagenUrl = imagenFallback;
  }

  const tieneImagen = Boolean(imagenUrl);

  const verRecetas = () => navigate("/recetas");

  // =======================
  //  DESCRIPCIÓN POR CATEGORÍA
  // =======================
  const categoria = alimento?.categoriaId || "default";
  const descripcion =
    descripcionesPorCategoria[categoria] || descripcionesPorCategoria.default;

  return (
    <div className="alimento-card" onClick={verRecetas}>
      {tieneImagen ? (
        <img
          src={imagenUrl}
          alt={alimento?.nombre || "Alimento"}
          className="alimento-img"
        />
      ) : (
        <div className="alimento-sin-imagen">
          <span className="alimento-sin-imagen-icono">🌿</span>
          <p className="alimento-sin-imagen-texto">Registro sin imagen</p>
        </div>
      )}

      <div className="alimento-content">
        <h3>{alimento?.nombre}</h3>
        <p>{descripcion}</p>
      </div>
    </div>
  );
};

export default AlimentosCard;
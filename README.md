# 🎨 Colorímetro — Paint Formula Finder

> Ingresa cualquier valor RGB o HEX y obtén instantáneamente las fórmulas de pintura más cercanas del dataset, con ajustes proporcionales hacia tu color objetivo.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

---

## ✨ Características

- **Búsqueda KNN en tiempo real** — Encuentra las 5 fórmulas más cercanas usando distancia Euclidiana en espacio RGB
- **1 289 fórmulas de pintura** — Dataset completo con 3 bases y 14 tintes industriales
- **Ajuste proporcional** — Escala automática de cantidades de tinte hacia el color objetivo
- **Múltiples formas de entrada** — Sliders RGB, inputs numéricos, campo HEX, paleta de muestras
- **Métricas del modelo** — Dashboard completo con MAE, RMSE, R² por canal y Delta-E
- **100% client-side** — Sin backend requerido, listo para Vercel

---

## 🗂 Estructura del proyecto

```
colorimetro/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata
│   │   ├── page.tsx            # Página principal (App Router)
│   │   └── globals.css         # Tailwind + CSS variables
│   ├── components/
│   │   ├── ColorInput/
│   │   │   ├── ColorPreview.tsx     # Vista previa del color seleccionado
│   │   │   ├── ColorSliders.tsx     # Sliders R/G/B
│   │   │   ├── HexInput.tsx         # Campo HEX + botón buscar
│   │   │   └── RGBNumberInputs.tsx  # Inputs numéricos R, G, B
│   │   ├── FormulaCard/
│   │   │   ├── FormulaCard.tsx      # Tarjeta de resultado principal
│   │   │   ├── TintRow.tsx          # Fila individual de tinte
│   │   │   └── AdjustmentSection.tsx # Ajustes proporcionales
│   │   ├── MetricsDashboard/
│   │   │   └── MetricsDashboard.tsx # Dashboard de métricas del modelo
│   │   ├── LeftPanel.tsx        # Panel izquierdo (inputs)
│   │   ├── MiniMetrics.tsx      # Métricas compactas en sidebar
│   │   ├── RightPanel.tsx       # Panel derecho (resultados)
│   │   └── SampleSwatches.tsx   # Paleta de colores de muestra
│   ├── hooks/
│   │   └── useColorSearch.ts   # Estado central + debounce de búsqueda
│   ├── lib/
│   │   ├── colorUtils.ts       # hex↔rgb, distancia, luminancia
│   │   ├── constants.ts        # Nombres/colores de tintes, métricas
│   │   ├── formulaEngine.ts    # Motor KNN + ajuste proporcional
│   │   └── paintData.ts        # 1 289 registros (auto-generado)
│   └── types/
│       └── paint.ts            # Interfaces TypeScript del dominio
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## 🚀 Instalación y uso

### Requisitos

- Node.js 18+
- npm / yarn / pnpm

### Instalación

```bash
git clone https://github.com/tu-usuario/colorimetro.git
cd colorimetro
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build para producción

```bash
npm run build
npm run start
```

### Verificar tipos TypeScript

```bash
npm run type-check
```

---

## 🧠 Lógica del motor de búsqueda

### Algoritmo KNN

El motor usa **K-Nearest Neighbors (k=5)** con distancia Euclidiana en el espacio RGB:

```
ΔE = √((R₁-R₂)² + (G₁-G₂)² + (B₁-B₂)²)
```

### Ajuste proporcional de tintes

Cuando la fórmula encontrada no coincide exactamente con el color objetivo, se aplica un **factor de escala** basado en:

- **Ratio de luminancia**: `tgtLum / srcLum`
- **Ratio de saturación**: `tgtSat / srcSat`
- **Factor combinado**: `clamp(0.5 * (lumRatio + satRatio), 0.2, 4.0)`

### Dataset

| Base | Registros | Tintes disponibles |
|------|-----------|-------------------|
| Pastel Base (P) | ~612 | AXX, B, BS, BVE, C, DXE, E, F, L, REE, ZS |
| Accent Base (A) | ~458 | Todos los 14 tintes |
| Medium Tint Base (M) | ~219 | AXX, B, BS, C, DXE, E, F, L, REE, RS, ZS |

### Tintes industriales

| Código | Nombre | Color |
|--------|--------|-------|
| AXX | Organic Yellow | 🟡 |
| B | Lamp Black | ⚫ |
| BS | Magenta | 🌸 |
| BVE | Hi-Strength Yellow | 🟡 |
| C | Yellow Oxide | 🟤 |
| DXE | Hi-Strength Green | 🟢 |
| E | Phthalo Blue | 🔵 |
| F | Red Oxide | 🔴 |
| KX | Titanium Dioxide | ⚪ |
| L | Raw Umber | 🟫 |
| ORE | Hi-Strength Orange | 🟠 |
| REE | Hi-Strength Red | 🔴 |
| RS | Blue HS | 🔵 |
| ZS | Violet | 🟣 |

---

## 📊 Métricas del modelo (Test set, n=129)

| Métrica | Valor |
|---------|-------|
| MAE global | 13.82 |
| RMSE (Euclidean RGB) | 28.64 |
| Base type accuracy | 88.4% |
| R² canal R | 0.768 |
| R² canal G | 0.881 |
| R² canal B | 0.950 |
| ΔE < 10 (imperceptible) | 20.9% |
| ΔE < 20 (aceptable) | 45.7% |

---

## 🚢 Despliegue en Vercel

1. Haz fork / clona el repositorio
2. Importa el proyecto en [vercel.com](https://vercel.com)
3. Selecciona el framework **Next.js** (detectado automáticamente)
4. Haz clic en **Deploy** — no se requieren variables de entorno

---

## 🔧 Extensibilidad

### Añadir un backend ML (FastAPI)

Si en el futuro deseas usar un modelo ML real (en lugar de KNN):

1. Crea un endpoint en FastAPI:
   ```python
   @app.post("/predict")
   async def predict(rgb: RGB) -> FormulaResult: ...
   ```
2. Crea una API route en Next.js (`src/app/api/predict/route.ts`)
3. Llama al endpoint desde el hook `useColorSearch`
4. Agrega `NEXT_PUBLIC_API_URL` en `.env.local`

### Actualizar el dataset

1. Ejecuta `fase1_limpieza.py` y `fase2_encoding.py` con nuevos datos
2. Regenera `paintData.ts` usando el script de conversión incluido en `/scripts`

---

## 🛠 Tecnologías

- **[Next.js 14](https://nextjs.org/)** — App Router, SSR/CSR híbrido
- **[TypeScript 5](https://www.typescriptlang.org/)** — Tipado estricto de extremo a extremo
- **[Tailwind CSS 3](https://tailwindcss.com/)** — Utilidad-first styling
- **[React 18](https://react.dev/)** — Concurrent features, hooks
- **Space Mono + DM Sans** — Tipografía del sistema

---

## 📄 Licencia

MIT — libre para uso personal y comercial.

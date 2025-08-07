# Grupo Bahía - Website

Sitio web profesional para Grupo Bahía, empresa especializada en hostelería, construcción y eventos.

## 🚀 Tecnologías

- **Next.js 14** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos

## 📁 Estructura

```
├── app/                    # App Router de Next.js
│   ├── bahia-torrejon/    # Página del restaurante Torrejón
│   ├── bahia-camarma/     # Página del restaurante Camarma
│   └── page.tsx           # Página principal
├── components/            # Componentes reutilizables
├── public/               # Archivos estáticos
│   └── BahiaTorrejon/   # Imágenes del restaurante
└── styles/              # Estilos globales
```

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar en producción
npm start
```

## 🌐 Despliegue

El proyecto está optimizado para desplegarse en Vercel:

1. Conecta tu repositorio de GitHub a Vercel
2. Vercel detectará automáticamente que es un proyecto Next.js
3. Las imágenes están en `/public` y se servirán automáticamente
4. El dominio será: `tu-proyecto.vercel.app`

## 📸 Imágenes

Las imágenes de los restaurantes están en:
- `/public/BahiaTorrejon/` - Imágenes de Bahía Torrejón
- `/public/BahiaCamarma/` - Imágenes de Bahía Camarma (pendiente)

## 🎨 Características

- ✅ Diseño responsive
- ✅ Animaciones suaves
- ✅ Páginas individuales para cada restaurante
- ✅ Galería de imágenes
- ✅ Información de contacto
- ✅ Menús detallados
- ✅ Efectos visuales profesionales 
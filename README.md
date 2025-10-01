# The Phantom Heist - Landing Page

Landing page profesional para The Phantom Heist, un videojuego cooperativo de robo en realidad virtual.

## Características

- **Stack Moderno**: React 18 + Vite + Tailwind CSS
- **Diseño Responsive**: Funciona perfectamente en móvil, tablet y desktop
- **Accesible**: Cumple con estándares WCAG (navegación por teclado, ARIA labels, contraste)
- **Performante**: Menos de 50KB gzipped, carga instantánea
- **Principios de Diseño**: Implementa visibilidad, feedback, restricciones, consistencia y affordance

## Principios de Diseño de Interacción Implementados

### 1. **Visibilidad**
- Navegación sticky siempre accesible
- Estados del sistema claramente visibles (progreso de hackeo, sistemas comprometidos)
- Indicadores visuales de scroll y secciones

### 2. **Feedback**
- Efectos hover en todos los elementos interactivos
- Animaciones de transición suaves (300ms)
- Confirmación visual de acciones (sistemas hackeados)
- Micro-interacciones en botones y tarjetas

### 3. **Restricciones**
- Botones deshabilitados cuando no aplicables
- Validación de estados (no se puede hackear dos veces)
- Flujo guiado de navegación

### 4. **Consistencia**
- Paleta de colores uniforme
- Espaciado sistemático (múltiplos de 4px)
- Tipografía coherente (Inter para texto, Courier para código)
- Estructura repetible en componentes similares

### 5. **Affordance**
- Botones claramente clickeables con sombras y hover
- Enlaces con underline en hover
- Elementos interactivos con cursor pointer
- Iconografía que sugiere funcionalidad

### 6. **Accesibilidad**
- Navegación por teclado funcional
- Skip-to-content link
- ARIA labels en elementos interactivos
- Contraste WCAG AA (4.5:1 mínimo)
- Tamaños de fuente legibles (16px+)

### 7. **Minimizar Carga Cognitiva**
- Jerarquía visual clara (títulos, subtítulos, cuerpo)
- Máximo 3 niveles de información por sección
- Iconografía para reforzar conceptos
- Espaciado generoso entre secciones

## Instalación
```bash
# Clonar o extraer el proyecto
cd phantom-heist

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
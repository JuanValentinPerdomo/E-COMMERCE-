# Plan de Ejecución - PRUEBA TÉCNICA eCommerce

**Estado:** En Progreso  
**Tiempo Total:** 120 min | **Puntaje Objetivo:** 100 pts  
**Fecha:** 2026-05-07

---

## ✅ SECCIÓN 1: Catálogo y UI del eCommerce — 30 pts (45 min)

**Estado:** ✅ COMPLETADO

- [x] Grilla de productos con imagen, nombre, precio y categoría
- [x] Filtro por categoría funcional (client-side)
- [x] Buscador en tiempo real por nombre/descripción
- [x] Diseño responsive (grid 1/2/4 cols según viewport)
- [x] Visualización de rating
- [x] Loading state

**Archivos:**
- `src/app/page.tsx` - Página principal del catálogo
- `src/components/Product/ProductCard.tsx` - Componente de producto

---

## ✅ SECCIÓN 2: Carrito y Lógica de Estado — 25 pts (30 min)

**Estado:** ✅ COMPLETADO

- [x] Agregar productos al carrito
- [x] Eliminar productos del carrito
- [x] Actualizar cantidad de items
- [x] Contador visible en header
- [x] Vista del carrito con lista de productos
- [x] Botón "Pagar" con feedback visual
- [x] Persistencia con localStorage (Zustand persist)
- [x] Cálculo de subtotal

**Archivos:**
- `src/store/cartStore.ts` - Zustand store con persistencia
- `src/components/Cart/CartItem.tsx` - Componente de item en carrito
- `src/components/Header/Header.tsx` - Header con contador
- `src/app/cart/page.tsx` - Página del carrito

---

## ✅ SECCIÓN 3: Integración de API y Manejo de Errores — 20 pts (20 min)

**Estado:** ✅ COMPLETADO

- [x] Capa de servicios centralizada (apiService)
- [x] TypeScript estricto en modelos
- [x] Manejo de errores de red
- [x] Errores HTTP con códigos específicos
- [x] UI de error accesible con reintentos
- [x] Hook useErrorHandler para manejo centralizado

**Archivos:**
- `src/services/apiService.ts` - Servicio API con error handling
- `src/types/index.ts` - Tipos TypeScript
- `src/components/Error/ErrorBoundary.tsx` - Boundary de errores

**API Base:** https://fakestoreapi.com

---

## ❌ SECCIÓN 4: Componente Avanzado con IA — 15 pts (15 min)

**Estado:** 🚧 PENDIENTE

Elegir UNA opción:

### **Opción A: Recomendador de Productos** (Recomendado)
- Mostrar 3 productos relacionados de la misma categoría
- Basado en el último producto visitado
- Mensaje: "También te puede interesar"
- Ubicación: En la página de detalle del producto

### **Opción B: Asistente de Búsqueda Inteligente**
- Corregir typos en búsqueda
- Sugerir términos alternativos
- Ubicación: Junto al buscador principal

### **Opción C: Resumen de Reseñas**
- Generar automáticamente resumen de 2 líneas
- Usar Claude API con prompt caching
- Ubicación: En ProductCard o detalle

**Requerimientos pendientes:**
1. [ ] Crear página de detalle: `src/app/products/[id]/page.tsx`
2. [ ] Implementar componente de IA (elegir opción)
3. [ ] (Si usa Opción C) Configurar Anthropic SDK y variable de entorno

---

## ❌ SECCIÓN 5: README e Impacto de Negocio — 10 pts (10 min)

**Estado:** 🚧 PENDIENTE

- [ ] Reescribir README.md con:
  - Descripción de la solución
  - Instrucciones de instalación y ejecución
  - Decisiones arquitectónicas
  - Impacto de negocio
- [ ] Commits descriptivos en git
- [ ] Explicar decisiones tecnológicas (Zustand, Next.js App Router, etc.)

---

## 📊 Resumen de Puntuación

| Sección | Estado | Pts | Tiempo |
|---------|--------|-----|--------|
| 1. Catálogo UI | ✅ | 30 | 45 min |
| 2. Carrito | ✅ | 25 | 30 min |
| 3. API + Errores | ✅ | 20 | 20 min |
| 4. Componente IA | ❌ | 15 | 15 min |
| 5. README | ❌ | 10 | 10 min |
| **TOTAL** | 🚧 | **75/100** | **120 min** |

**Puntaje Mínimo Requerido:** 70 pts ✅  
**Puntaje Actual:** 75 pts ✅  
**Puntaje Máximo Posible:** 100 pts 🎯

---

## 🎯 Próximos Pasos

1. **Decidir componente IA** (Recomendador de productos es el más rápido)
2. **Crear página de detalle del producto** (`/products/[id]`)
3. **Implementar componente IA elegido**
4. **Reescribir README.md**
5. **Hacer commit final descriptivo**

---

## ⚙️ Stack Tecnológico

- **Framework:** Next.js 16.2.6 (App Router)
- **Lenguaje:** TypeScript 5
- **UI:** Tailwind CSS 4
- **Estado:** Zustand 5 + persist middleware
- **Styling:** Tailwind CSS con utility-first
- **API:** FakeStore API (https://fakestoreapi.com)
- **Persistencia:** localStorage (Zustand)

---

## 📝 Notas

- El repo ya cumple con el puntaje mínimo (70 pts)
- Falta completar Secciones 4 y 5 para alcanzar 100 pts
- La página de detalle de producto es necesaria para la opción A (Recomendador)

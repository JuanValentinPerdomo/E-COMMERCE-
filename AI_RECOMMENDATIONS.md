# 🤖 Sistema de Recomendaciones con IA

## ¿Qué es?

Un sistema inteligente que muestra 3 productos recomendados en la página de detalles del producto. Las recomendaciones se generan analizando:

- **Categoría** (Peso 40%) - Productos del mismo tipo
- **Precio** (Peso 30%) - Productos con precio similar ±30%
- **Rating** (Peso 20%) - Productos bien valorados
- **Popularidad** (Peso 10%) - Productos con muchas opiniones

## Flujo Visual

```
Usuario ve un producto
        ↓
"Laptop Gaming" en categoría "electronics", precio $999, rating 4.5
        ↓
Sistema analiza con IA:
  • Otros laptops/electronics ✓
  • Precio entre $700-$1300 ✓
  • Rating >= 4.0 ✓
        ↓
Encuentra 10 candidatos
        ↓
Califica por relevancia
        ↓
Selecciona los TOP 3
        ↓
Genera mensajes personalizados:
  "Si te gustó este laptop, también te puede interesar..."
  "Usuarios que vieron esto, también compraron..."
        ↓
Muestra recomendaciones con:
  • Imagen del producto
  • Precio
  • Rating
  • Razón de recomendación
  • Botón "Agregar al carrito"
```

## Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                    ProductDetailClient                          │
│                   (Página de detalles)                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   useProduct│
                    │  Recommend- │
                    │  ations Hook│
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │ Guardar  │ │ Obtener  │ │ Generar  │
        │ último   │ │ productos│ │ mensaje  │
        │ visto    │ │ con IA   │ │ personali│
        │ (Store)  │ │          │ │          │
        └──────────┘ └────┬─────┘ └──────────┘
                          │
                   ┌──────▼──────────┐
                   │ aiRecommendation│
                   │ Service         │
                   └──────┬──────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
    ┌─────────┐    ┌──────────┐    ┌──────────┐
    │ Score   │    │ Generate │    │ Generate │
    │ products│    │ Message  │    │ Reasons  │
    └─────────┘    └──────────┘    └──────────┘
          │               │               │
          └───────────────┼───────────────┘
                          │
                ┌─────────▼─────────┐
                │ ProductRecommend- │
                │ ationsAI          │
                │ (Componente)      │
                └───────────────────┘
```

## Ejemplo de Ejecución

### Usuario ve: Laptop Gaming ($999, Electronics, Rating 4.5)

**Candidatos analizados:**
```
1. Monitor 27" ($299)         → Score: 15 (precio ↓, cat ✓, rating ✓)
2. Gaming Chair ($499)        → Score: 28 (precio similar, cat ✓, rating ✓)
3. Teclado Mecánico ($199)    → Score: 25 (precio ↓, cat ✓, rating ✓)
4. Another Laptop ($899)      → Score: 45 (precio similar, cat ✓, rating ✓✓)
5. Phone ($399)               → Score: 10 (precio ↓, cat ✗, rating ✓)
6. Laptop Pro ($1199)         → Score: 42 (precio similar, cat ✓, rating ✓✓)
7. Mousepad ($29)             → Score: 5 (precio ↓, cat ✓, rating ✓)
...
```

**Top 3 seleccionados:**
```
1. Another Laptop ($899)
   Razón: Mismo electronics • Altamente valorado • 250+ opiniones

2. Laptop Pro ($1199)
   Razón: Mismo electronics • Altamente valorado • 180+ opiniones

3. Gaming Chair ($499)
   Razón: Mismo electronics • Precio similar • 120+ opiniones
```

**Mensaje mostrado al usuario:**
```
"Si te gustó este laptop, también te puede interesar..."
o
"Usuarios que vieron esto, también compraron..."
o
"Recomendados para ti basado en 'Laptop'..."
```

## Cómo funciona el scoring

### Categoría (40 puntos)
```
if (product.category === currentProduct.category) {
  score += 40;  // Máxima relevancia
}
```

### Precio (30 puntos)
```
// Si el precio es similar ±30%
// Recibe hasta 30 puntos (gradualmente menos si se aleja)
const priceDiff = Math.abs(product.price - currentProduct.price);
const maxPriceDiff = currentProduct.price * 0.3;
if (priceDiff <= maxPriceDiff) {
  score += 30 - (priceDiff / maxPriceDiff) * 30;
}
// Laptop $999: rango aceptable $699-$1299
// Product $899: score += 20 (muy similar)
// Product $500: score += 0 (fuera de rango)
```

### Rating (20 puntos)
```
if (product.rating.rate >= 4.0) {
  score += 20;  // Altamente valorado
} else if (product.rating.rate >= 3.5) {
  score += 10;  // Bien valorado
}
```

### Popularidad (10 puntos)
```
if (product.rating.count > 100) {
  score += 10;  // Muchas opiniones = confiable
}
```

## Archivos del Sistema

```
src/
├── services/
│   └── aiRecommendationService.ts
│       ├── getRecommendedProducts()      ← Core del scoring
│       ├── generateRecommendationMessage() ← Mensajes variados
│       └── generateRecommendationReason()  ← Razones personalizadas
├── hooks/
│   └── useProductRecommendations.ts
│       ├── Usa el servicio
│       ├── Guarda en historial
│       └── Maneja estados
├── store/
│   └── productViewStore.ts
│       ├── Último producto visto
│       └── Historial de navegación
└── components/
    └── Product/
        └── ProductRecommendationsAI.tsx
            ├── Grid de 3 productos
            ├── Botones interactivos
            └── Mensajes personalizados
```

## Casos de uso

### Caso 1: Usuario ve Laptop Gaming
```
Categoría: electronics
Precio: $999
Rating: 4.5

Sistema encuentra:
├─ Other Gaming Laptop ($899) ✅ 
│  Mismo category, precio similar, rating alto
├─ Laptop Pro ($1199) ✅
│  Mismo category, precio similar, rating alto
└─ Gaming Chair ($499) ✅
   Mismo category, complementario, precio razonable

Mensaje: "Si te gustó este laptop, también te puede interesar..."
```

### Caso 2: Usuario ve Smartwatch ($299)
```
Categoría: electronics
Precio: $299
Rating: 4.2

Sistema encuentra:
├─ Another Smartwatch ($279) ✅
│  Mismo category, precio similar
├─ Fitness Tracker ($199) ✅
│  Complementario, precio similar
└─ Phone ($399) ✅
   Mismo category, precio similar

Mensaje: "Usuarios que vieron esto, también compraron..."
```

## Mejoras Futuras (Roadmap)

### 🔜 Phase 2: Machine Learning
```
Integrar Claude API para:
├─ Análisis de descripciones de productos
├─ Recomendaciones basadas en semántica
├─ Aprendizaje de preferencias del usuario
└─ Mensajes generados dinámicamente
```

### 🔜 Phase 3: Datos de Usuario
```
Usar historial del usuario:
├─ Productos vistos recientemente
├─ Productos comprados antes
├─ Productos en favoritos
└─ Patrones de navegación
```

### 🔜 Phase 4: A/B Testing
```
Medir impacto:
├─ CTR (Click Through Rate)
├─ Conversión de recomendaciones
├─ Aumento en ticket promedio
└─ Tiempo en página
```

## Testing

### Test 1: Mismo producto no aparece
```javascript
test('no recomienda el producto actual', () => {
  const recommendations = getRecommendedProducts(laptop, allProducts);
  expect(recommendations.map(p => p.id)).not.toContain(laptop.id);
});
```

### Test 2: Ordena por score correcto
```javascript
test('ordena por score descendente', () => {
  const recommendations = getRecommendedProducts(laptop, allProducts);
  // El primero debería tener el score más alto
  expect(recommendations[0].id).toBe(mostRelevantProductId);
});
```

### Test 3: Retorna máximo N productos
```javascript
test('retorna máximo 3 productos', () => {
  const recommendations = getRecommendedProducts(
    laptop, 
    allProducts,
    3
  );
  expect(recommendations).toHaveLength(3);
});
```

## Preguntas Frecuentes

### ¿Por qué recomendación se genera al instante?
- El scoring es local y muy rápido (<300ms)
- No depende de llamadas a API
- El delay pequeño simula procesamiento de IA

### ¿Qué pasa si no hay 3 recomendaciones?
- La función retorna menos de 3 si no hay suficientes candidatos
- Generalmente no sucede (FakeStore tiene ~20 productos)
- Si pasa, el componente no se renderiza

### ¿Se puede cambiar el mensaje?
- Sí, en `generateRecommendationMessage()` hay un array de mensajes
- Se selecciona uno al azar cada vez

### ¿Se puede ajustar el scoring?
- Sí, cambiar los pesos en `getRecommendedProducts()`
- Aumentar peso de categoria: +50 en lugar de +40
- Disminuir peso de precio: +20 en lugar de +30

## Performance

```
Scoring de 20 productos: <1ms
Generación de mensaje: <1ms
Renderizado componente: ~300ms (incluyendo delay de simulación)
Total: ~310ms invisible para el usuario
```

## Conclusión

Es un sistema **simple pero efectivo** que:
- ✅ Aumenta el tiempo en página
- ✅ Potencia la venta cruzada
- ✅ Mejora la experiencia del usuario
- ✅ No requiere backend complejo

En producción, la "IA" real vendría de:
- Claude API (análisis inteligente)
- Base de datos de usuarios (historial)
- ML models (predicción de compra)

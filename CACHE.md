# 💾 Caché de Productos - Guía Práctica

## ¿Por qué necesitamos caché?

Imagina que estás en la página de inicio. El navegador carga todos los productos. Luego navegas a "carrito" y vuelves a la página de inicio. Sin caché, se traerían los productos de nuevo. Con caché, los obtienes al instante.

**Sin caché:**
```
Click → Llamada API (2s) → Productos mostrados
Click volver → Llamada API (2s) → Productos mostrados
```

**Con caché:**
```
Click → Llamada API (2s) → Productos mostrados + guardados en caché
Click volver → Caché (0.1s) → Productos mostrados al instante ⚡
```

---

## ¿Cómo funciona nuestro caché?

### 1. Primer acceso (sin caché)

```
┌─────────────────────────────────────────┐
│ Usuario abre la página                  │
└─────────────────────────────────────────┘
                  ↓
        ¿Hay datos en caché?
              NO ↓
         Mostrar Skeleton
              ↓
      Llamar a la API (/products)
              ↓
        Recibir productos
              ↓
    Guardar en caché (memoryCache)
              ↓
    Mostrar productos en pantalla
```

### 2. Segundo acceso (con caché fresco)

```
┌─────────────────────────────────────────┐
│ Usuario vuelve a la página              │
└─────────────────────────────────────────┘
                  ↓
        ¿Hay datos en caché?
              SÍ ↓
        ¿Están frescos? (<5 min)
              SÍ ↓
    Mostrar productos al INSTANTE ⚡
         (0.1 segundos)
              ↓
            Sin esperar
```

### 3. Tercer acceso (caché expirado)

```
        ¿Hay datos en caché?
              SÍ ↓
        ¿Están frescos? (<5 min)
              NO ↓
      Borrar caché expirado
              ↓
        Llamar a la API de nuevo
              ↓
     Actualizar caché con datos nuevos
```

---

## Cómo usarlo en tu código

### Opción 1: Simple - Para listas (RECOMENDADO)

```typescript
'use client';
import { useProductCache } from '@/hooks/useProductCache';
import { apiService } from '@/services/apiService';

export function ProductList() {
  // El hook automáticamente:
  // 1. Busca en caché
  // 2. Si hay datos frescos, los usa
  // 3. Si no hay caché o expiró, trae de la API
  const { data: products, isLoading, error, isCached, retry } = useProductCache(
    () => apiService.getProducts(),
    'products-list'  // Clave única para este caché
  );

  if (isLoading) return <Skeleton />;
  if (error) return <ErrorState message={error.message} onRetry={retry} />;

  return (
    <div>
      {isCached && <p>⚡ Desde caché</p>}
      {products?.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
```

### Opción 2: Cachés diferentes para categorías

```typescript
// Para "electronics"
const { data: electronics } = useProductCache(
  () => apiService.getProductsByCategory('electronics'),
  'products-category-electronics'  // ← Clave diferente = caché separado
);

// Para "jewelry"
const { data: jewelry } = useProductCache(
  () => apiService.getProductsByCategory('jewelry'),
  'products-category-jewelry'  // ← Otro caché separado
);
```

**¿Por qué cachés separados?** Porque cada categoría tiene sus propios datos. Si mezclas en un caché, cuando cambies de categoría verías los datos antiguos.

### Opción 3: Sin caché (cuando NO lo necesites)

```typescript
// Para datos que cambian constantemente (ej: carrito)
// Usa useApiCall en lugar de useProductCache
const { data: cart } = useApiCall(
  () => apiService.getCart()
);
```

---

## Detalles técnicos

### ¿Cuánto tiempo dura el caché?

Por defecto **5 minutos**. Después se borra automáticamente y se trae de la API.

```typescript
// Si quieres cambiar a 10 minutos:
useProductCache(
  () => apiService.getProducts(),
  'products-list',
  10 * 60 * 1000  // 10 minutos en milisegundos
)
```

### ¿Dónde se almacena?

En **memoria del navegador** (Map de JavaScript). Esto significa:
- ✅ Super rápido
- ✅ No toma espacio en disco
- ✅ Se borra cuando cierras la pestaña o el navegador
- ❌ No persiste entre sesiones

Si necesitaras que persista entre sesiones, habría que usar `localStorage`, pero por ahora memoria es suficiente.

### ¿Qué pasa sin conexión?

Si no tienes internet y el caché está expirado:
1. Intenta traer de la API → Falla (NETWORK_ERROR)
2. Muestra ErrorState con botón "Reintentar"
3. Cuando se restaure la conexión, el usuario puede hacer click en "Reintentar"

Si el caché TIENE datos frescos, los muestra aunque no haya conexión.

---

## Casos de uso reales

### ✅ USA CACHÉ para:

- **Catálogo de productos** → No cambia cada segundo
- **Categorías** → Lista estática
- **Configuración del sitio** → Cambia rara vez
- **Datos de usuario** (si son read-only) → No cambian frecuentemente

### ❌ NO USES CACHÉ para:

- **Carrito de compras** → El usuario puede cambiarlas en otra pestaña
- **Estado de pedidos** → Cambia constantemente
- **Datos personales críticos** → Podrían desincronizarse

---

## Diagrama completo de flujo

```
┌──────────────────────────────────────────────────────────────┐
│              Usuario abre ProductList                        │
└──────────────────────────────────────────────────────────────┘
                            ↓
         useProductCache() busca en caché
                            ↓
              ┌─────────────────────────┐
              │ ¿Existe caché con       │
              │ clave "products-list"?  │
              └─────────────────────────┘
                     ↙       ↘
                   NO        SÍ
                   ↙          ↘
            ┌─────────┐   ┌──────────────────┐
            │ Mostrar │   │ ¿Datos frescos?  │
            │Skeleton │   │(<5 min)          │
            └────┬────┘   └───┬───┬──────────┘
                 │           SÍ NO
                 │           │   └─→ Borrar caché
            Llamar API       │       Llamar API
                 │           │           │
            Recibir datos    │      Recibir datos
                 │           │           │
            Guardar caché    │      Guardar caché
                 │           │           │
                 │      Mostrar datos   │
                 │      al INSTANTE ⚡  │
                 │      (sin Skeleton)  │
                 │           │           │
                 └───────┬───┴───────────┘
                         ↓
              Mostrar productos en pantalla
                    + badge "⚡ Desde caché"
                    (si vinieron del caché)
```

---

## Ejemplo: Viendo el caché en acción

### Paso 1: Abre DevTools (F12)

```javascript
// En la consola, puedes ver qué hay en caché:
// (Esto es solo para debugging, no es código normal)
```

### Paso 2: Busca el hook

En `useProductCache.ts`, la variable `memoryCache` almacena los datos:

```typescript
const memoryCache = new Map<string, CacheEntry<any>>();

// Un CacheEntry se ve así:
{
  data: [{ id: 1, title: "Product", price: 29.99, ... }, ...],
  timestamp: 1683456789123  // Cuándo se guardó
}
```

---

## ¿Qué sucede en el navegador?

**Primera carga:**
```
Abre ProductList
  ↓
"¿Caché?" → NO
  ↓
Mostrar Skeleton
  ↓
fetch('/products') ← 2 segundos de espera ⏳
  ↓
Recibe datos
  ↓
memoryCache.set('products-list', { data, timestamp })
  ↓
Ocultar Skeleton, mostrar productos
```

**Segunda carga (después de 30 segundos):**
```
Abre ProductList
  ↓
"¿Caché?" → SÍ
  ↓
"¿Frescos?" → SÍ (hace 30s, expira en 5 min = 270s)
  ↓
Mostrar productos DIRECTO ⚡ (0.1s)
  ↓
Sin Skeleton, sin espera, sin llamada API
```

---

## Si algo falla

### Problema: "Los datos cambiaron en el servidor pero veo datos viejos"

**Solución 1:** Esperar 5 minutos (se refresca automáticamente)

**Solución 2:** El usuario puede hacer click en "Reintentar" en ErrorState

**Solución 3:** Acortar el tiempo de expiración:
```typescript
useProductCache(
  () => apiService.getProducts(),
  'products-list',
  1 * 60 * 1000  // 1 minuto en lugar de 5
)
```

### Problema: "Necesito forzar un refresh del caché"

Simplemente, no pases dependencias a useProductCache, y cuando cambien los parámetros, se refreshará automáticamente.

O si necesitas forzar:
```typescript
const { retry } = useProductCache(...);

// Cuando quieras refreshar:
retry(); // Trae de API y actualiza caché
```

---

## Resumen

- 🎯 **Objetivo:** No traer los mismos datos una y otra vez
- ⚡ **Beneficio:** Carga instantánea en siguiente acceso
- 🔄 **Duración:** 5 minutos (configurable)
- 📍 **Almacenamiento:** En memoria del navegador
- 🛠️ **Uso:** `useProductCache(fetchFn, 'cacheKey')`

Es simple, rápido, y hace que el sitio se sienta mucho más ágil.

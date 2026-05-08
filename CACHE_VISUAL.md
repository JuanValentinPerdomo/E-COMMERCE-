# 📊 Caché de Productos - Diagramas Visuales

## Vista General del Sistema

```
                    Tu Aplicación
                   ┌─────────────┐
                   │             │
            ┌──────┤ Componente  ├──────┐
            │      │             │      │
            │      └─────────────┘      │
            │                           │
            ↓                           ↓
    ┌──────────────┐            ┌──────────────┐
    │ useProductCache          │ useApiCall   │
    │ (CON caché)              │ (SIN caché)  │
    └────────┬─────┘            └──────────────┘
             │
             ↓
    ┌─────────────────┐
    │ memoryCache Map │  ← Almacena datos frescos
    └────────┬────────┘
             │
             ├─→ Si hay datos frescos: Usarlos al instante ⚡
             │
             └─→ Si no hay / expiró: Llamar API
                       ↓
                ┌──────────────┐
                │   API        │
                │   (2 seg)    │
                └──────┬───────┘
                       ↓
                  Guardar en caché
                       ↓
                  Mostrar datos
```

---

## Escenario 1: Primera vez que abres la app

```
TIEMPO: 0:00    Usuario abre ProductList
                ↓
TIEMPO: 0:00    useProductCache busca caché
                │
                ├─ ¿Existe 'products-list' en memoryCache?
                │
                └─→ ❌ NO
                   ↓
TIEMPO: 0:00    Mostrar esqueletos (Skeleton)
                ├─ Card 1: [████████]
                ├─ Card 2: [████████]
                ├─ Card 3: [████████]
                └─ Card 4: [████████]
                ↓
TIEMPO: 0:00    Inicia llamada HTTP
                GET https://fakestoreapi.com/products
                ↓
TIEMPO: 2:00    ✅ Respuesta recibida (200 OK)
    [
      { id: 1, title: "Laptop", price: 999, image: "...", rating: {...} },
      { id: 2, title: "Phone", price: 499, image: "...", rating: {...} },
      ...
    ]
                ↓
TIEMPO: 2:00    Guardar en caché
    memoryCache.set('products-list', {
      data: [...20 productos...],
      timestamp: 1684234567000
    })
                ↓
TIEMPO: 2:00    Renderizar productos reales
                ├─ [Laptop] $999
                ├─ [Phone] $499
                ├─ [Watch] $199
                └─ [Headphones] $99
                ↓
TIEMPO: 2:00    ✅ Usuario ve productos

RESUMEN:
┌─────────────────────────────────────────┐
│ Tiempo esperado: ~2 segundos            │
│ Fuente: API (primer acceso siempre)     │
│ Caché guardado: SÍ ⚡                   │
└─────────────────────────────────────────┘
```

---

## Escenario 2: Navegas a otra página y vuelves (caché fresco)

```
TIEMPO: 0:00    [Usuario vio productos]
                [Usuario hace click en "Carrito"]
                ↓
TIEMPO: 2:30    [Usuario está en página del carrito]
                [Usuario hace click en "Volver al catálogo"]
                ↓
TIEMPO: 2:30    useProductCache busca caché
                │
                ├─ ¿Existe 'products-list' en memoryCache?
                │
                └─→ ✅ SÍ
                   ↓
TIEMPO: 2:30    ¿Están frescos los datos?
    Timestamp del caché: 1684234567000
    Tiempo actual:       1684234687000
    Diferencia: 2 minutos
    Duración máx: 5 minutos
                │
                └─→ ✅ Frescos (<5 min) ✓
                   ↓
TIEMPO: 2:30    Mostrar datos del caché DIRECTAMENTE
    [Laptop] $999
    [Phone] $499
    [Watch] $199
    [Headphones] $99
    
    Badge: ⚡ Desde caché
                ↓
TIEMPO: 2:30    ✅ Usuario ve productos AL INSTANTE

RESUMEN:
┌─────────────────────────────────────────┐
│ Tiempo esperado: ~0.1 segundos ⚡       │
│ Fuente: Caché en memoria                │
│ API llamada: NO                         │
│ Ahorro: 1.9 segundos por cada acceso    │
└─────────────────────────────────────────┘
```

---

## Escenario 3: Caché expirado (después de 5+ minutos)

```
TIEMPO: 0:00    [Usuario vio productos]
                memoryCache['products-list'] guardado
                Timestamp: 1684234567000
                ↓
TIEMPO: 6:00    [Usuario vuelve a la página después de 6 minutos]
                ↓
TIEMPO: 6:00    useProductCache busca caché
                │
                ├─ ¿Existe 'products-list'?
                │
                └─→ ✅ SÍ
                   ↓
TIEMPO: 6:00    ¿Están frescos?
    Diferencia: 6 minutos
    Límite: 5 minutos
                │
                └─→ ❌ EXPIRADO
                   ↓
TIEMPO: 6:00    Borrar del caché
    memoryCache.delete('products-list')
                ↓
TIEMPO: 6:00    Mostrar Skeleton (de nuevo)
                ├─ Card 1: [████████]
                ├─ Card 2: [████████]
                ├─ Card 3: [████████]
                └─ Card 4: [████████]
                ↓
TIEMPO: 6:00    Llamar API de nuevo
                GET /products
                ↓
TIEMPO: 8:00    Recibir datos frescos ✓
                ↓
TIEMPO: 8:00    Guardar en caché (timestamp actualizado)
                memoryCache.set('products-list', {
                  data: [...20 productos...],
                  timestamp: 1684234927000  ← Actualizado
                })
                ↓
TIEMPO: 8:00    Mostrar productos nuevos

RESUMEN:
┌─────────────────────────────────────────┐
│ Tiempo esperado: ~2 segundos            │
│ Por qué: Caché expiró, refrescar datos  │
│ Ahorro: 0 seg (es necesario actualizar) │
└─────────────────────────────────────────┘
```

---

## Comparación: Con vs Sin Caché

```
ESCENARIO: Usuario navega por la app durante 10 minutos

═══════════════════════════════════════════════════════════════

SIN CACHÉ (cada vez llamada a API):

Acción                      Tiempo      Total
────────────────────────────────────────────
Abre home                   2 seg       2 seg
Entra a "electronics"       2 seg       4 seg
Vuelve a home               2 seg       6 seg ← ❌ Espera de nuevo
Entra a "jewelry"           2 seg       8 seg
Vuelve a home               2 seg       10 seg ← ❌ Espera de nuevo

TOTAL DE ESPERA: 10 segundos
LLAMADAS API: 5


═══════════════════════════════════════════════════════════════

CON CACHÉ (datos frescos se reutilizan):

Acción                      Tiempo      Total
────────────────────────────────────────────
Abre home                   2 seg       2 seg
Entra a "electronics"       2 seg       4 seg
Vuelve a home               0.1 seg     4.1 seg ⚡ Instante
Entra a "jewelry"           2 seg       6.1 seg
Vuelve a home               0.1 seg     6.2 seg ⚡ Instante

TOTAL DE ESPERA: 6.2 segundos
LLAMADAS API: 3
MEJORA: 37% más rápido


═══════════════════════════════════════════════════════════════
```

---

## Flujo de Decisión Completo

```
                    ┌─────────────────┐
                    │ Abre componente │
                    │ ProductList     │
                    └────────┬────────┘
                             │
                             ↓
                    ┌─────────────────────────┐
                    │ Ejecutar useProductCache│
                    │ con cacheKey            │
                    └─────────┬───────────────┘
                              │
                              ↓
                    ┌─────────────────────────┐
                    │ const cached =          │
                    │ memoryCache.get(key)    │
                    └────────┬────────────────┘
                             │
                    ┌────────┴─────────┐
                    │                  │
                    ↓                  ↓
            ❌ undefined        ✅ Encontrado
                    │                  │
                    │                  ↓
                    │        ┌──────────────────┐
                    │        │ ¿Edad < 5 min?   │
                    │        │ Date.now() -      │
                    │        │ timestamp         │
                    │        └──┬────────────┬──┘
                    │           │            │
                    │       ✅ Fresco    ❌ Viejo
                    │           │            │
                    │           │            ↓
                    │           │        Borrar
                    │           │        del mapa
                    │           │            │
                    └───┬───────┴────┬───────┘
                        │            │
                        ↓            ↓
                   ┌─────────────────────┐
                   │ Llamada API GET     │
                   │ /products           │
                   └──────────┬──────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
                ✅ OK (200)        ❌ Error
                    │                   │
                    ↓                   ↓
            Recibir JSON         HttpError
                    │                   │
                    ↓                   ↓
    ┌──────────────────────┐  ┌────────────────┐
    │ Guardar en caché:    │  │ setState({     │
    │ memoryCache.set(     │  │   error,       │
    │   key,               │  │   isLoading... │
    │   {data, timestamp}  │  │ })             │
    │ )                    │  └────────────────┘
    └──────────┬───────────┘
               │
               ↓
    ┌──────────────────────┐
    │ setState({           │
    │   data,              │
    │   isLoading: false,  │
    │   error: null,       │
    │   isCached: false    │
    │ })                   │
    └──────────┬───────────┘
               │
               ↓
    ┌──────────────────────┐
    │ Renderizar           │
    │ productos en         │
    │ pantalla             │
    └──────────┬───────────┘
               │
               ↓
    ┌──────────────────────┐
    │ ✅ Usuario ve datos  │
    │    (sin Skeleton)    │
    └──────────────────────┘
```

---

## Tabla de Estados

```
╔═══════════════════════════════════════════════════════════════════════════╗
║                           ESTADO DEL HOOK                                 ║
╠══════════════════════════════════════════════════════════════════════════╣
║ Escenario          │ isLoading │ data │ error │ isCached │ Mostrar      ║
╠════════════════════╪═══════════╪══════╪═══════╪══════════╪══════════════╣
║ Primera carga      │ true      │ null │ null  │ false    │ Skeleton     ║
║ API responde OK    │ false     │ ✅   │ null  │ false    │ Productos    ║
║ API falla (error)  │ false     │ null │ ✅    │ false    │ ErrorState   ║
║ Desde caché fresco │ false     │ ✅   │ null  │ true ⚡  │ Productos    ║
║ Recargando (retry) │ true      │ null │ null  │ false    │ Skeleton     ║
╚════════════════════╧═══════════╧══════╧═══════╧══════════╧══════════════╝
```

---

## Analógía del mundo real

Imagina que tienes una **librería en tu casa**:

- **Sin caché:** Cada vez que quieres leer un libro, vas a la librería del barrio (2 minutos), lo compras/pides, y vuelves.

- **Con caché:** La primera vez que quieres leer "Harry Potter", vas a la librería. Pero ahora lo tienes en tu casa. La próxima vez que lo quieres, está en tu estante (0.1 segundos). No necesitas ir a la librería de nuevo.

- **Caché expirado:** Pasaron 6 meses y la versión en tu casa está vieja. Vuelves a la librería para traer la edición nueva (son 2 minutos de nuevo).

Eso es básicamente lo que hace `useProductCache`.

---

## En números

Para una app típica de e-commerce durante una sesión de 10 minutos:

```
Uso promedio:
├─ 5 navegaciones entre la home y otras páginas
└─ Cada uno sin caché = 2 segundos de espera

SIN CACHÉ:
└─ 5 x 2 segundos = 10 segundos de espera acumulada

CON CACHÉ (datos frescos):
├─ Primera carga: 2 segundos
├─ Siguientes 4 cargas: 0.1 segundos cada una (del caché)
└─ Total: 2 + (4 x 0.1) = 2.4 segundos
  
RESULTADO: 75% más rápido ⚡
```

Eso significa que tu app se siente **significativamente más rápida** sin hacer casi nada especial.

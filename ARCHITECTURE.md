# Service Layer Architecture

## 📋 Estructura Implementada

```
src/
├── services/
│   ├── httpClient.ts          ← HTTP wrapper centralizado
│   ├── apiService.ts          ← Endpoints de negocio
│   └── index.ts               ← Exports centralizados
├── hooks/
│   └── useApiCall.ts          ← Hook para manejar API calls
├── types/
│   └── index.ts               ← Tipos TypeScript (Product, HttpError, etc)
└── components/
    └── Examples/
        └── CategoriesListExample.tsx  ← Componente ejemplo
```

## 🏗️ Capas de Abstracción

### Capa 1: Types (`src/types/index.ts`)
- ✅ `Product` - Tipado estricto del modelo
- ✅ `CartItem` - Tipado del carrito
- ✅ `HttpError` - Errores HTTP estructurados
- ✅ `ApiErrorCode` - Códigos de error tipados

```typescript
export type ApiErrorCode =
  | 'NETWORK_ERROR'    // Caída de red
  | 'TIMEOUT_ERROR'    // Timeout (>10s)
  | 'NOT_FOUND'        // 404
  | 'SERVER_ERROR'     // 5xx
  | 'VALIDATION_ERROR' // 4xx
  | 'UNAUTHORIZED'     // 401
  | 'UNKNOWN_ERROR';
```

### Capa 2: HttpClient (`src/services/httpClient.ts`)
Wrapper centralizado para HTTP que:
- ✅ Maneja timeouts (10s por defecto)
- ✅ Convierte respuestas HTTP a errores tipados
- ✅ Detecta problemas de red automáticamente
- ✅ Valida contenido JSON

**Métodos disponibles:**
```typescript
httpClient.get<T>(endpoint, options?)
httpClient.post<T>(endpoint, data?, options?)
```

### Capa 3: ApiService (`src/services/apiService.ts`)
Encapsula endpoints específicos:
```typescript
apiService.getProducts()
apiService.getProductById(id)
apiService.getProductsByCategory(category)
apiService.getCategories()
```

### Capa 4: useApiCall Hook (`src/hooks/useApiCall.ts`)
Hook React que maneja:
- Estados de carga
- Errores tipados
- Reintentos
- Dependencias reactivas

## 🔄 Flujo de Error Centralizado

```
Component
    ↓
useApiCall Hook
    ↓
apiService.getProducts()
    ↓
httpClient.get<T>()
    ↓
[Network Call]
    ↓
Response Handler
    ├─ ❌ Network Error → HttpError('Network failed', 'NETWORK_ERROR')
    ├─ ⏱️  Timeout → HttpError('Request timeout', 'TIMEOUT_ERROR')
    ├─ 404 → HttpError('...', 'NOT_FOUND')
    ├─ 5xx → HttpError('...', 'SERVER_ERROR')
    └─ ✅ OK → Return data as T
    ↓
useApiCall { data, error, retry }
    ↓
Component renders with state
```

## 💡 Ventajas

### ✅ Tipado Estricto
- Todos los modelos de datos son tipados (`Product`, `CartItem`)
- Errores tipados con `ApiErrorCode` enumerado
- TypeScript evita errores en tiempo de compilación

### ✅ Manejo Centralizado de Errores
- Un único lugar donde se definen códigos de error
- Interceptor HTTP que convierte respuestas a errores estructurados
- Detección automática de: network, timeout, 404, 5xx, validation

### ✅ Sin Fetch Directo
- Componentes nunca hacen `fetch()` directo
- Todo va a través de `apiService`
- Fácil auditar y cambiar endpoints

### ✅ UX Mejorada
- Mensajes de error accionables
- Botón "Reintentar" en ErrorState
- Estados de carga con Skeletons
- Timeout automático después de 10 segundos

### ✅ Mantenible
- Un cambio en la API se refleja en un solo lugar
- Fácil agregar nuevos endpoints
- Fácil de testear (httpClient es mockeable)

## 🔌 Cómo Usarlo en Componentes

### Forma Simple (useApiCall)
```typescript
'use client';
import { useApiCall } from '@/hooks/useApiCall';
import { apiService } from '@/services/apiService';
import { ErrorState } from '@/components/ErrorState';

export function MyComponent() {
  const { data, isLoading, error, retry } = useApiCall(
    () => apiService.getProducts()
  );

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error.message} onRetry={retry} />;
  
  return <ProductList products={data} />;
}
```

### Forma Compleja (Manual)
```typescript
'use client';
import { useEffect, useState } from 'react';
import { apiService, HttpError } from '@/services/apiService';

export function MyComponent() {
  const [data, setData] = useState(null);
  const [error, setError] = useState<HttpError | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await apiService.getProducts();
      setData(result);
    } catch (err) {
      setError(err instanceof HttpError ? err : new HttpError(
        'Unknown', 'UNKNOWN_ERROR'
      ));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  // Handle states...
}
```

## 📦 Imports Centralizados

```typescript
// ✅ Desde el barrel export
import { apiService, HttpError } from '@/services';

// ✅ O directo
import { apiService } from '@/services/apiService';
import { useApiCall } from '@/hooks/useApiCall';

// ✅ Tipos
import type { Product, CartItem, ApiErrorCode } from '@/types';
```

## 🧪 Testing

```typescript
import { httpClient } from '@/services/httpClient';

jest.mock('@/services/httpClient');

test('loads products', async () => {
  (httpClient.get as jest.Mock).mockResolvedValue([
    { id: 1, title: 'Product' }
  ]);
  
  const products = await apiService.getProducts();
  expect(products).toHaveLength(1);
});

test('handles network errors', async () => {
  (httpClient.get as jest.Mock).mockRejectedValue(
    new HttpError('Network failed', 'NETWORK_ERROR')
  );
  
  await expect(apiService.getProducts()).rejects.toThrow();
});
```

## 🚀 Próximos Pasos

1. **Reemplazar componentes que usan fetch directo** con la nueva capa
2. **Agregar endpoints POST/PUT/DELETE** si se necesitan
3. **Implementar caché** si hay datos repetidos
4. **Agregar analytics** de errores
5. **Implementar retry automático** para errores transitorios

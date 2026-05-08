# API Service Layer Documentation

## Overview

La capa de servicios proporciona una forma centralizada y tipada de hacer llamadas a la API con manejo robusto de errores, timeouts y reintentos.

## Architecture

### 1. **HttpClient** (`src/services/httpClient.ts`)
Wrapper centralizado para todas las llamadas HTTP que:
- Maneja timeouts (10s por defecto)
- Convierte errores HTTP a `HttpError` tipados
- Maneja errores de red y de parsing
- Soporta GET y POST (extensible para otros métodos)

```typescript
// Uso directo (raro)
import { httpClient } from '@/services/httpClient';

const products = await httpClient.get<Product[]>('/products');
```

### 2. **ApiService** (`src/services/apiService.ts`)
Capa de negocio que encapsula los endpoints específicos de la API:

```typescript
import { apiService } from '@/services/apiService';

// Obtener todos los productos
const products = await apiService.getProducts();

// Obtener producto por ID
const product = await apiService.getProductById(1);

// Obtener productos por categoría
const electronics = await apiService.getProductsByCategory('electronics');

// Obtener categorías
const categories = await apiService.getCategories();
```

### 3. **useApiCall Hook** (`src/hooks/useApiCall.ts`)
Hook personalizado que maneja:
- Estados de carga
- Errores tipados
- Función de reintentar
- Dependencias reactivas

```typescript
'use client';
import { useApiCall } from '@/hooks/useApiCall';
import { apiService } from '@/services/apiService';

export function ProductList() {
  const { data: products, isLoading, error, retry } = useApiCall(
    () => apiService.getProducts(),
    [] // dependencies
  );

  if (isLoading) return <Skeleton />;
  if (error) return <ErrorState message={error.message} onRetry={retry} />;
  
  return <div>{products?.map(p => ...)}</div>;
}
```

### 4. **Error Handling**
Todos los errores son de tipo `HttpError` con información estructurada:

```typescript
export type ApiErrorCode =
  | 'NETWORK_ERROR'    // Problemas de conexión
  | 'TIMEOUT_ERROR'    // Timeout en la petición (>10s)
  | 'NOT_FOUND'        // 404
  | 'SERVER_ERROR'     // 5xx
  | 'VALIDATION_ERROR' // 4xx (excepto 404)
  | 'UNAUTHORIZED'     // 401
  | 'UNKNOWN_ERROR';   // Otros errores

// Acceso a información de error
catch (error: HttpError) {
  console.log(error.message);      // Mensaje de error
  console.log(error.code);         // Código tipado
  console.log(error.statusCode);   // Status HTTP (opcional)
}
```

## Ejemplos de Uso

### Ejemplo 1: Componente Simple con useApiCall

```typescript
'use client';
import { useApiCall } from '@/hooks/useApiCall';
import { apiService } from '@/services/apiService';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';

export function CategoryFilter() {
  const { data: categories, isLoading, error, retry } = useApiCall(
    () => apiService.getCategories()
  );

  if (isLoading) return <Skeleton />;
  if (error) return <ErrorState message={error.message} onRetry={retry} />;

  return (
    <div>
      {categories?.map(cat => (
        <button key={cat}>{cat}</button>
      ))}
    </div>
  );
}
```

### Ejemplo 2: Manejo Manual (para lógica compleja)

```typescript
'use client';
import { useState, useEffect } from 'react';
import { apiService, HttpError } from '@/services/apiService';

export function ProductDetail({ productId }: { productId: number }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState<HttpError | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadProduct = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiService.getProductById(productId);
      setProduct(data);
    } catch (err) {
      setError(err instanceof HttpError ? err : new HttpError(
        'Unknown error',
        'UNKNOWN_ERROR'
      ));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [productId]);

  if (isLoading) return <Skeleton />;
  if (error) {
    return <ErrorState message={error.message} onRetry={loadProduct} />;
  }

  return <ProductView product={product} />;
}
```

### Ejemplo 3: Manejando Códigos de Error Específicos

```typescript
try {
  const product = await apiService.getProductById(999);
} catch (error) {
  if (error instanceof HttpError) {
    switch (error.code) {
      case 'NOT_FOUND':
        showNotification('Producto no encontrado');
        break;
      case 'NETWORK_ERROR':
        showNotification('Verifica tu conexión a internet');
        break;
      case 'TIMEOUT_ERROR':
        showNotification('La petición tardó mucho tiempo');
        break;
      case 'SERVER_ERROR':
        showNotification('Error en el servidor, intenta más tarde');
        break;
      default:
        showNotification(error.message);
    }
  }
}
```

## Buenas Prácticas

### ✅ DO:
- Siempre usar `apiService` en lugar de `fetch` directo
- Manejar errores en el nivel apropiado (global o local)
- Mostrar mensajes de error accionables al usuario
- Proporcionar un botón "Reintentar" cuando sea apropiado
- Usar `useApiCall` para llamadas sencillas

### ❌ DON'T:
- No hacer `fetch` directo desde componentes
- No ignorar errores de red
- No mostrar códigos de error técnicos al usuario
- No duplicar lógica de manejo de errores
- No hardcodear URLs de API

## Extensibilidad

### Agregar un nuevo endpoint:

```typescript
// 1. Agregar el método a apiService
export const apiService = {
  // ... métodos existentes
  
  async createProduct(data: CreateProductDTO): Promise<Product> {
    return httpClient.post<Product>('/products', data);
  },
};

// 2. Usarlo en componentes normalmente
const product = await apiService.createProduct({ title: 'Nuevo' });
```

### Configurar timeout personalizado:

```typescript
// En el método de apiService
async getSlowEndpoint(): Promise<Data> {
  return httpClient.get<Data>('/slow-endpoint', {
    timeout: 30000, // 30 segundos
  });
}
```

## Testing

Los servicios se pueden testear fácilmente mockeando `httpClient`:

```typescript
jest.mock('@/services/httpClient');
import { httpClient } from '@/services/httpClient';

it('should handle product loading', async () => {
  (httpClient.get as jest.Mock).mockResolvedValue([
    { id: 1, title: 'Product' }
  ]);

  const products = await apiService.getProducts();
  expect(products).toHaveLength(1);
});
```

# Implementación de Pila Estática en JavaScript

## Descripción
Este proyecto implementa una estructura de datos **Pila Estática** en JavaScript, basada en los métodos `estaLlena` y `estaVacia` del ejemplo de Java en Wikipedia.

## Características
- ✅ **Pila estática** con capacidad fija
- ✅ Implementa principio **LIFO** (Last In, First Out)
- ✅ Métodos de validación `estaLlena()` y `estaVacia()`
- ✅ Manejo de desbordamiento superior e inferior
- ✅ Ejemplo de uso completo incluido

## Métodos Implementados

### `constructor(tamaño)`
Inicializa la pila con una capacidad máxima específica.

### `estaLlena()`
Verifica si la pila ha alcanzado su capacidad máxima.

### `estaVacia()`
Verifica si la pila no contiene elementos.

### `push(elemento)`
Agrega un elemento al tope de la pila (si hay espacio disponible).

### `pop()`
Extrae y retorna el elemento del tope de la pila (si no está vacía).

## Uso
```javascript
const pila = new Pila(3);
pila.push(1);
pila.push(2);
console.log(pila.estaLlena()); // false
console.log(pila.pop()); // 2
```

## Ejecución
```bash
node java-javascript-pila.js
```

## Autor
Proyecto de aprendizaje - Estructuras de datos
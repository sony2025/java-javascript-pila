// Reto
//Implementa los métodos  "estaLlena" y "estaVacia" 
// del ejemplo de Java en Wikipedia pero en JavaScript.
class Pila {
    constructor(tamaño) {
        this.tamaño = tamaño;
        this.elementos = [];
    }

    estaLlena() {
        return this.elementos.length >= this.tamaño;
    }

    estaVacia() {
        return this.elementos.length === 0;
    }

    push(elemento) {
        if (!this.estaLlena()) {
            this.elementos.push(elemento);
        } else {
            console.log("La pila está llena");
        }
    }
    
    pop() {
        if (!this.estaVacia()) {
            return this.elementos.pop();
        } else {
            console.log("La pila está vacía");
            return null;
        }
    }
}

// Ejemplo de uso
const pila = new Pila(3);
console.log(pila.estaVacia());
console.log(pila.estaLlena());
pila.push(1);
pila.push(2);
pila.push(3);
console.log(pila.estaLlena());
pila.push(4);
pila.pop();
console.log(pila.estaLlena());

console.log(pila.estaVacia());
pila.pop();
pila.pop();
console.log(pila.estaVacia());
pila.pop();

console.log(pila.estaVacia());
console.log(pila.estaLlena());
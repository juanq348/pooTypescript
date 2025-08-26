# INVESTIGACIÓN
1. ¿Qué diferencia existe entre extends y implements en TypeScript?

    `Extends` lo que tiene es que se utiliza para heredar de una `clase base` y `reutilizar` lo que tenga, mientras que `implements` se usa para forzar el `contrato` de una interfaz, para asegurar que la clase implemente todos los métodos y propiedades.
---
2. ¿Qué ventajas ofrece el tipado fuerte en funciones y clases?
 
    Gracias al tipado fuerte se pueden detectar errores en tiempo compilación y también para facilitar en tiempo de compilación.
---
3. ¿Qué significa que una clase sea abstracta?
   
    El hecho de que una clase sea `abstracta`, indica que no se va a poder crear una `instancia` a partir de esta, sino que se van a crear instancias a partir de sus `clases hijas`. Tambien hay que agregar que de esta se van a heredar las propiedades y métodos.
---
4. ¿Por qué conviene usar getters y setters para el encapsulamiento?
   
    Esto sirve mucho cuando se quiere acceder a propiedades que son privadas, se le pueden agregar validaciones y otras cosas para controlar su acceso.
---
5. Ejemplificar cómo tipar:
   
a. Una función con parámetros obligatorios y opcionales.
```bash
function saludar(nombre:string, saludo?:string):string{
    return `${saludo ?? "Hola"}, ${nombre}`;
}
```
b. Una función que devuelve una Promise.
```bash
function obtenerDatos(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Datos cargados"), 1000);
  });
}
```

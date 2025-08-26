import { Libro } from "./models/Libro.js";
import { Revista } from "./models/Revista.js";
import { Usuario } from "./models/Usuario.js";
const libro1 = new Libro(1, "El Señor De Los Anillos: La Comunidad Del Anillo", "J. R. R. Tolkien", 576, " Literatura fantástica");
const libro2 = new Libro(2, "El Señor De Los Anillos: El Retorno Del Rey", "J. R. R. Tolkien", 770, " Literatura fantástica");
const revista1 = new Revista(1, "The Last Of Us: Un antes y un después en la cultura de los videojuegos", "Patica", 1);
const usuario1 = new Usuario(1, "Juan Q");
usuario1.prestar(libro1);
usuario1.prestar(revista1);
usuario1.prestar(libro2);
usuario1.prestar(libro1);
usuario1.mostrarPrestados();
usuario1.mostrarUltimaPrestacion();
const materiales = [libro1, libro2, revista1];
console.log("Lista de libros");
materiales.forEach((materiales) => materiales.mostrarInfo());
//# sourceMappingURL=main.js.map
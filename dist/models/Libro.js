import { Material } from "./Material.js";
export class Libro extends Material {
    paginas;
    genero;
    constructor(id, titulo, autor, paginas, genero) {
        super(id, titulo, autor);
        this.paginas = paginas;
        this.genero = genero;
    }
    mostrarInfo() {
        console.log(`Información del libro || Titulo: ${this.titulo} || Autor: ${this.autor} || Páginas: ${this.paginas} || ${this.genero ? `|| Género ${this.genero}` : ""}`);
    }
}
//# sourceMappingURL=Libro.js.map
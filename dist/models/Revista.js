import { Material } from "./Material.js";
export class Revista extends Material {
    edicion;
    constructor(id, titulo, autor, edicion) {
        super(id, titulo, autor);
        this.edicion = edicion;
    }
    mostrarInfo() {
        console.log(`Datos de la revista || Título: ${this.titulo} || Autor: ${this.autor} || N° Edición: ${this.edicion}`);
    }
}
//# sourceMappingURL=Revista.js.map
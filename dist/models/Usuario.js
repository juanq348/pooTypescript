export class Usuario {
    id;
    nombre;
    materialesPrestados = [];
    ultimaPrestacion;
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
    }
    prestar(material) {
        if (material.disponible) {
            material.disponible = false;
            this.materialesPrestados.push(material);
            this.ultimaPrestacion = material;
            console.log(`${this.nombre} ha prestado ${material.titulo}.`);
        }
        else {
            console.log(`El libro / revista ${material.titulo} no éxiste.`);
        }
    }
    mostrarPrestados() {
        console.log(`Lista de materiales prestados por: ${this.nombre}`);
        this.materialesPrestados.forEach((material) => material.mostrarInfo());
    }
    mostrarUltimaPrestacion() {
        console.log("Último material prestado:");
        this.ultimaPrestacion.mostrarInfo();
    }
}
//# sourceMappingURL=Usuario.js.map
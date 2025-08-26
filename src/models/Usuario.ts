import { IUsuario } from "../interfaces/IUsuario.js";
import { Material } from "./Material.js";

export class Usuario implements IUsuario{
    id:number;
    nombre:string;
    private materialesPrestados : Material[] = [];
    private ultimaPrestacion! : Material;

    constructor(id: number, nombre: string){
        this.id = id;
        this.nombre = nombre;
    }

    prestar(material: Material): void {
        if(material.disponible){
            material.disponible = false;
            this.materialesPrestados.push(material);
            this.ultimaPrestacion = material;
            console.log(`${this.nombre} ha prestado ${material.titulo}.`)
        } else {
            console.log(`El libro / revista ${material.titulo} no éxiste.`)
        }
    }

    mostrarPrestados(): void{
        console.log(`Lista de materiales prestados por: ${this.nombre}`)
        this.materialesPrestados.forEach((material) => material.mostrarInfo());
    }

    mostrarUltimaPrestacion() : void{
        console.log("Último material prestado:")
        this.ultimaPrestacion.mostrarInfo();
    }
}
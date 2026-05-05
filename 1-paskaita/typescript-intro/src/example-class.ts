class Automobilis {
  marke: string;
  modelis: string;
  rida: number;
  metai: number;
  arNaudotas: boolean;
  private _arVogtas: boolean;

  constructor(
    marke: string,
    modelis: string,
    rida: number,
    metai: number,
    arNaudotas: boolean,
    arVogtas: boolean = false,
  ) {
    this.marke = marke;
    this.modelis = modelis;
    this.rida = rida;
    this.metai = metai;
    this.arNaudotas = arNaudotas;
    this._arVogtas = arVogtas;
  }

  setRida(naujaRida: number) {
    if (naujaRida < this.rida) {
      console.log(
        `Negalima sumažinti ridos nuo ${this.rida} iki ${naujaRida}.`,
      );
    } else {
      this.rida = naujaRida;
      console.log(`Rida atnaujinta: ${this.rida}`);
    }
  }

  getRida(): number {
    return this.rida;
  }

  // setter
  set arVogtas(vogtas: boolean) {
    this._arVogtas = vogtas;
  }

  // getter
  get arVogtas(): boolean {
    return this._arVogtas;
  }
}
const manoAutomobilis = new Automobilis("Toyota", "Corolla", 50000, 2015, true);
console.log("manoAutomobilis:", manoAutomobilis);
manoAutomobilis.setRida(55000);
console.log("Rida:", manoAutomobilis.getRida());
console.log("Ar vogtas?", manoAutomobilis.arVogtas);
manoAutomobilis.arVogtas = true;
console.log("Ar vogtas?", manoAutomobilis.arVogtas);

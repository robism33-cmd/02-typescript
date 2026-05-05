console.log("main ts veikia");

let manoVardas: string = "Tomas";
let manoAmzius: number = 30;
let arMokuProgramuoti: boolean = true;

console.log(manoVardas);
console.log(manoAmzius);
console.log(arMokuProgramuoti);

function pasisveikinkSuManimi(vardas: string): string {
  return `Labas, ${vardas}!`;
}

console.log(pasisveikinkSuManimi(manoVardas));

let masyvas: number[] = [1, 2, 3, 4, 5];
console.log(masyvas);

interface Asmuo {
  vardas: string;
  amzius: number;
}

let asmuo: Asmuo = {
  vardas: "Tomas",
  amzius: 30,
};
let kitaAsmuo: Asmuo = {
  vardas: "Jonas",
  amzius: 25,
};

console.log(asmuo);
console.log(kitaAsmuo);

interface Rezultatas {
  taskuSuma: number;
  vardas: string;
  pavarde?: string;
  arlaimejo: boolean;
}
let zaidejas: Rezultatas = {
  taskuSuma: 100,
  vardas: "Tomas",
  arlaimejo: true,
};
console.log(zaidejas);

function pvz(): string {
  return "Tai yra pavyzdinė funkcija";
}

console.log(pvz());

function example(
  skaicius: number,
  arSkaiciuoti: boolean,
): { result: boolean; value: number } {
  return { result: arSkaiciuoti, value: skaicius * 2 };
}

console.log(example(42, true));

function sudetiSkaicius(a: number, b: number): number {
  return a + b;
}

console.log(sudetiSkaicius(5, 10));

function atimtiSkaicius(a: number, b: number): number {
  return a - b;
}

console.log(atimtiSkaicius(10, 5));

function daugintiSkaicius(a: number, b: number): number {
  return a * b;
}

console.log(daugintiSkaicius(5, 10));

function dalintiSkaicius(a: number, b: number): number {
  if (b === 0) {
    throw new Error("Dalyba iš nulio negalima");
  }
  return a / b;
}

console.log(dalintiSkaicius(10, 5));

let rezultatas = 123;
console.log(rezultatas);
let kitaRezultatas = true;
console.log(kitaRezultatas);
// arba
let manoRezultatas: any = 123;

function pvzVoid(): void {
  console.log("Ši funkcija nieko negrąžina");
}

pvzVoid();

function pvzNever(): never {
  throw new Error("Ši funkcija visada meta klaidą");
}

try {
  pvzNever();
} catch (error) {
  console.error("Klaida: ", error);
}

interface ManoTipas {
  savybe1: string;
  savybe2: number;
}
let manoObjektas: ManoTipas = {
  savybe1: "Reikšmė 1",
  savybe2: 42,
};
console.log(manoObjektas);

type ManoKitasTipas = {
  savybeA: boolean;
  savybeB: string;
};
let manoKitasObjektas: ManoKitasTipas = {
  savybeA: true,
  savybeB: "Reikšmė B",
};
console.log(manoKitasObjektas);

enum Spalvos {
  Raudona,
  Zalia,
  Melyna,
}
let manoSpalva: Spalvos = Spalvos.Raudona;
console.log(manoSpalva);

enum KitosSpalvos {
  Geltona = "Geltona",
  Oranzine = "Oranzine",
  Violetine = "Violetine",
}
let kitaSpalva: KitosSpalvos = KitosSpalvos.Oranzine;
console.log(kitaSpalva);

type NewType1 = string | number | boolean;
let kintamasis: NewType1 = "Tekstas";
console.log(kintamasis);
kintamasis = 42;
console.log(kintamasis);
kintamasis = true;
console.log(kintamasis);

interface AsmuoSuAmziumi {
  vardas: string;
  amzius: number;
}

function gautiAsmeniSuAmziumi(vardas: string, amzius: number): AsmuoSuAmziumi {
  return { vardas, amzius };
}

let asmuoSuAmziumi = gautiAsmeniSuAmziumi("Tomas", 30);
console.log(asmuoSuAmziumi);

type NewType1 = string | number | boolean;
type NewType2 = NewType1 & { specialProperty: string };

let newTipas: NewType2 = {
  specialProperty: "Speciali reikšmė",
  // Taip pat turi būti suderinamas su NewType1, todėl gali būti string, number arba boolean
  // Pavyzdžiui:
  // "Tekstas" arba 42 arba true
  // Čia pasirenkame string variantą:
  ...("Tekstas" as NewType1),
};

console.log(newTipas);

type skaiciuotuvas = (a: number, b: number) => number;
function sudeti(
  skaicius1: number,
  skaicius2: number,
  skaiciuotuvas: skaiciuotuvas,
): number {
  return skaicius1 + skaicius2;
}

let suma: skaiciuotuvas = (x, y) => x + y;
let rezultatasSuma = sudeti(5, 10, suma);
console.log(rezultatasSuma);

let daugyba: skaiciuotuvas = (x, y) => x * y;
let rezultatasDaugyba = sudeti(5, 10, daugyba);
console.log(rezultatasDaugyba);
const funkcija: (a: number, b: number) => number = (
  a: number,
  b: number,
): number => a + b;
console.log(funkcija(5, 10));

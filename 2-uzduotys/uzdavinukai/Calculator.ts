class Calculator {
  skaicius1: number;
  skaicius2: number;

  constructor() {
    this.skaicius1 = 25;
    this.skaicius2 = 5;
  }

  sudetis(skaicius1: number, skaicius2: number): number {
    return skaicius1 + skaicius2;
  }
  atimtis(skaicius1: number, skaicius2: number): number {
    return skaicius1 - skaicius2;
  }
  daugyba(skaicius1: number, skaicius2: number): number {
    return skaicius1 * skaicius2;
  }
  dalyba(skaicius1: number, skaicius2: number): number {
    if (skaicius2 === 0) {
      throw new Error("Dalyba iš nulio negalima.");
    }
    return skaicius1 / skaicius2;
  }
}
console.log("Calculator:", Calculator);
const manoKalkuliatorius = new Calculator();
console.log("manoKalkuliatorius:", manoKalkuliatorius);
console.log("Sudetis:", manoKalkuliatorius.sudetis(10, 5));
console.log("Atimtis:", manoKalkuliatorius.atimtis(10, 5));
console.log("Daugyba:", manoKalkuliatorius.daugyba(10, 5));
console.log("Dalyba:", manoKalkuliatorius.dalyba(10, 5));

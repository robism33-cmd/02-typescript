interface Asmuo {
  vardas: string;
  amzius: number;
  isStudent?: boolean;
}
let asmuo: Asmuo = {
  vardas: "Tomas",
  amzius: 30,
  isStudent: true,
};
let isStudent: boolean = asmuo.isStudent!;
console.log(asmuo);
console.log(isStudent);

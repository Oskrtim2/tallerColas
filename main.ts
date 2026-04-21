import * as readline from "readline";
import { PrintSystem, Organ, OrganType } from "./PrintSystem";

const system = new PrintSystem();
let idCounter = 1;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log("SISTEMA DE IMPRESIÓN 3D");
  console.log("1. Agregar órgano");
  console.log("2. Ver cola");
  console.log("3. Salir");
  console.log("=========================\n");

  rl.question("Seleccione una opción: ", handleOption);
}

function handleOption(option: string) {
  switch (option) {
    case "1":
      createOrgan();
      break;
    case "2":
      system.showQueue();
      showMenu();
      break
    case "3":
      rl.close();
      break;
    default:
      console.log("Opción inválida\n");
      showMenu();
  }
}

function createOrgan() {
  const types: OrganType[] = [
    "Corazón",
    "Riñón",
    "Hígado",
    "Pulmón",
    "Cerebro",
  ];

  const randomType = types[Math.floor(Math.random() * types.length)];
  const randomTime = Math.floor(Math.random() * 5) + 3;

  const organ = new Organ(
    idCounter++,
    randomType,
    "Biopolímero experimental",
    randomTime
  );

  system.addOrgan(organ);
  showMenu();
}

showMenu();
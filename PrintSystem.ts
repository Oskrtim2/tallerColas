import { Queue } from "./Queue";

export type OrganType =
  | "Corazón"
  | "Riñón"
  | "Hígado"
  | "Pulmón"
  | "Cerebro";

export class Organ {
  constructor(
    public id: number,
    public type: OrganType,
    public material: string,
    public printTime: number
  ) {}
}

export class PrintSystem {
  private queue = new Queue<Organ>();
  private printing = false;

  addOrgan(organ: Organ): void {
    console.log(`\nÓrgano agregado: ${organ.type} (ID: ${organ.id})`);
    this.queue.enqueue(organ);
    this.processQueue();
  }

  private async processQueue(): Promise<void> {
    if (this.printing) return;
    if (this.queue.isEmpty()) return;

    this.printing = true;

    const organ = this.queue.dequeue();
    if (!organ) return;

    console.log(`🖨️ Imprimiendo ${organ.type} (ID: ${organ.id})`);
    console.log(`⏳ Tiempo estimado: ${organ.printTime} segundos`);

    await new Promise((resolve) =>
      setTimeout(resolve, organ.printTime * 1000)
    );

    console.log(`✅ Impresión completada: ${organ.type} (ID: ${organ.id})\n`);

    this.printing = false;
    this.processQueue();
  }

  showQueue(): void {
    const items = this.queue.getAll();

    if (items.length === 0) {
      console.log("\n📭 La cola está vacía.\n");
      return;
    }

    console.log("\n📋 Órganos en espera:");
    items.forEach((organ) =>
      console.log(`- ${organ.type} (ID: ${organ.id})`)
    );
    console.log("");
  }
}
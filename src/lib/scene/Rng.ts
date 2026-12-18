export class Rng {
  static between(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }

  static int([min, max]: readonly [number, number]): number {
    return Math.floor(Rng.between(Math.round(min), Math.round(max) + 1));
  }

  static inRange([min, max]: readonly [number, number]): number {
    return Rng.between(min, max);
  }

  static pick<T>(list: readonly T[]): T {
    return list[Math.floor(Math.random() * list.length)];
  }

  static chance(probability: number): boolean {
    return Math.random() < probability;
  }

  static sign(): 1 | -1 {
    return Math.random() < 0.5 ? -1 : 1;
  }
}

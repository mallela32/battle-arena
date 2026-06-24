export class Character {
  private health: number;
  constructor(health: number) {
    this.health = health;
  }
  public getHealth(): number {
    return this.health;
  }
  takeDamage(damage: number): void {
    this.health -= damage;
  }
}

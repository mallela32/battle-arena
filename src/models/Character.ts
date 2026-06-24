export class Character {
  private health: number;
  name: string;
  weapon: string;
  damage: number;

  constructor(health: number, name: string, weapon: string, damage: number) {
    this.health = health;
    this.name = name;
    this.weapon = weapon;
    this.damage = damage;
  }

  getHealth(): number {
    return this.health;
  }

  takeDamage(damage: number): void {
    if (damage < 0) return;
    this.health = Math.max(0, this.health - damage);
  }

  isAlive(): boolean {
    return this.health > 0;
  }
}

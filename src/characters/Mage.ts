import type { IFightable } from "../interface/IFightable";
import { Character } from "../models/Character";

export class Mage extends Character implements IFightable {
  constructor(name: string, health: number, weapon: string, damage: number) {
    super(health, name, weapon, damage);
  }

  attack(target: Character): void {
    target.takeDamage(this.damage);
  }
}

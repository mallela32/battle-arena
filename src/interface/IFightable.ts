import type { Character } from "../models/Character";

export interface IFightable {
  attack(target: Character): void;
}

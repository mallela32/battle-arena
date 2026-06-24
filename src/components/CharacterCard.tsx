import type { Character } from "../models/Character";
import "./CharacterCard.css";

interface Props {
  character: Character;
  hp: number;
  maxHp: number;
}

export const CharacterCard = ({ character, hp, maxHp }: Props) => {
  const hpPercent = Math.round((hp / maxHp) * 100);
  const barColor =
    hpPercent > 50 ? "#1D9E75" : hpPercent > 25 ? "#EF9F27" : "#E24B4A";

  return (
    <div className="character-card">
      <div className="character-avatar">
        <span>{character.name === "Warrior" ? "⚔️" : "🧙"}</span>
      </div>
      <div className="character-info">
        <h2 className="character-name">{character.name}</h2>
        <p className="character-role">{character.weapon}</p>
      </div>
      <div className="character-hp">
        <div className="hp-label">
          <span>HP</span>
          <span>
            {Math.max(0, hp)} / {maxHp}
          </span>
        </div>
        <div className="hp-bar-track">
          <div
            className="hp-bar-fill"
            style={{ width: `${hpPercent}%`, background: barColor }}
          />
        </div>
      </div>
      <div className="character-attack">
        Attack: <span>{character.damage} dmg</span>
      </div>
    </div>
  );
};

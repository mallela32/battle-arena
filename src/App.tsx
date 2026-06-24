import { useRef, useState } from "react";
import { Warrior } from "./characters/Warrior";
import { Mage } from "./characters/Mage";
import { CharacterCard } from "./components/CharacterCard";
import { BattleLog } from "./components/BattleLog";
import "./App.css";

function App() {
  const warrior = useRef(new Warrior("Warrior", 100, "Melee Fighter", 30));
  const mage = useRef(new Mage("Mage", 100, "Magic Caster", 50));

  const [warriorHp, setWarriorHp] = useState(100);
  const [mageHp, setMageHp] = useState(100);
  const [logs, setLogs] = useState<string[]>([]);
  const [turn, setTurn] = useState(1);

  const winner =
    warriorHp <= 0 ? "🧙 Mage wins!" : mageHp <= 0 ? "⚔️ Warrior wins!" : null;

  const handleAttack = () => {
    if (winner) return;

    if (turn % 2 === 1) {
      warrior.current.attack(mage.current);
      setMageHp(mage.current.getHealth());
      setLogs((prev) => [
        `⚔️ Warrior attacks Mage for ${warrior.current.damage} dmg! Mage HP: ${mage.current.getHealth()}`,
        ...prev,
      ]);
    } else {
      mage.current.attack(warrior.current);
      setWarriorHp(warrior.current.getHealth());
      setLogs((prev) => [
        `🧙 Mage attacks Warrior for ${mage.current.damage} dmg! Warrior HP: ${warrior.current.getHealth()}`,
        ...prev,
      ]);
    }
    setTurn((prev) => prev + 1);
  };

  const handleReset = () => {
    warrior.current = new Warrior("Warrior", 100, "Melee Fighter", 30);
    mage.current = new Mage("Mage", 100, "Magic Caster", 50);
    setWarriorHp(100);
    setMageHp(100);
    setLogs([]);
    setTurn(1);
  };

  return (
    <div className="battle-arena">
      <h1 className="battle-title">⚔️ Battle Arena</h1>

      <div className="characters-row">
        <CharacterCard character={warrior.current} hp={warriorHp} maxHp={100} />
        <div className="vs-badge">VS</div>
        <CharacterCard character={mage.current} hp={mageHp} maxHp={100} />
      </div>

      {winner && <p className="winner-text">{winner}</p>}

      <div className="battle-actions">
        <button
          className="btn-attack"
          onClick={handleAttack}
          disabled={!!winner}
        >
          Attack ⚔️
        </button>
        <button className="btn-reset" onClick={handleReset}>
          🔄
        </button>
      </div>

      <BattleLog logs={logs} />
    </div>
  );
}

export default App;

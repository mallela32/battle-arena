import "./BattleLog.css";

interface Props {
  logs: string[];
}

export const BattleLog = ({ logs }: Props) => {
  return (
    <div className="battle-log">
      <p className="battle-log-title">Battle Log</p>
      {logs.length === 0 ? (
        <p className="battle-log-empty">Press Attack to begin!</p>
      ) : (
        logs.map((log, i) => (
          <p key={i} className="battle-log-entry">
            {log}
          </p>
        ))
      )}
    </div>
  );
};

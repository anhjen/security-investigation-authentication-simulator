import { DEFENSES } from "./types";

export function Briefing({ onOpenLab }: { onOpenLab: () => void }) {
  return (
    <div className="briefing">
      <p className="eyebrow">Build and evaluate a security artifact</p>
      <h1>What login defense best slows online password guessing without locking real people out?</h1>
      <p className="lede">
        In this lab, you are the attacker. You already know the username.
        You do not know the password. You will work down a fixed list of guesses
        against one account, and then compare how each defense changes the time it takes to break in.
      </p>

      <div className="brief-grid">
        <article className="panel">
          <h2>Threat model</h2>
          <p>
            This models an online attack, with the attacker submitting many passwords through the login form. The only thing that the attacker has is the username, nothing else The system has to refuse the attacker and still let
            real users in after true user error.
          </p>
        </article>
        <article className="panel">
          <h2>What gets measured</h2>
          <ul className="measure-list">
            <li>
              <strong>Guesses per minute</strong>
              The number of attempts the defense allows while the clock is running.
            </li>
            <li>
              <strong>Time to the planted password</strong>
              The amount of time it takes (based on a list-based guessing run takes) to hit a known test password.
            </li>
            <li>
              <strong>Delay for a real person</strong>
              The amount of time it takes for a real user to get in regardless of errors.
            </li>
          </ul>
        </article>
      </div>

      <h2 className="section-title">Three defenses!</h2>
      <div className="defense-cards">
        {DEFENSES.map((defense) => (
          <article key={defense.id} className="panel defense-card">
            <p className="eyebrow">{defense.short}</p>
            <h3>{defense.name}</h3>
            <p>{defense.summary}</p>
          </article>
        ))}
      </div>

      <div className="panel callout">
        <p>
          The attack lab plays the guess run in browser so the timing is
          visible. The comparison page puts all three defenses on the same
          wordlist with the numbers coming from the attack lab model. Each attack you run will be visible in the History tab.
        </p>
        <button type="button" className="primary" onClick={onOpenLab}>
          Enter the attack lab
        </button>
      </div>
    </div>
  );
}

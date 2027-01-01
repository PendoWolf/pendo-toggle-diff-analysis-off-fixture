import { useEffect, useState } from "react";
import { api, type AppState } from "./api";

type Action = "load" | "increment" | "decrement" | "reset" | "refresh";

// Seam for Pendo. Novus installs the Pendo agent, which provides window.pendo
// at runtime; this fires a Track Event. No-op when the agent isn't present
// (local dev), so the app and Playwright mocks both stay simple. Pendo matches
// event names exactly (case-sensitive), so pass them verbatim.
function trackEvent(name: string, props: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    try {
      window.pendo?.track?.(name, props);
    } catch {
      // Analytics must never break the app or be reported as a failed action.
    }
  }
}

// Fires the Track Event for an action that succeeded. `prev` is the state on
// screen when the action started; `next` is the API response. The counter is
// shared by all visitors, so `counter` is always the global value.
function trackSuccess(action: Action, prev: AppState, next: AppState) {
  switch (action) {
    case "load":
      // The state each visitor sees on arrival.
      trackEvent("demo-load", { counter: next.counter, lastAction: next.lastAction });
      break;
    case "increment":
      trackEvent("demo-increment", { counter: next.counter });
      break;
    case "decrement":
      trackEvent("demo-decrement", { counter: next.counter });
      break;
    case "reset":
      // The response is always 0 / "reset", so report what was discarded.
      trackEvent("demo-reset", { previousCounter: prev.counter, previousLastAction: prev.lastAction });
      break;
    case "refresh":
      // counter !== previousCounter means another visitor changed the counter
      // since this page last fetched it.
      trackEvent("demo-refresh", {
        counter: next.counter,
        lastAction: next.lastAction,
        previousCounter: prev.counter,
      });
      break;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>({ counter: 0, lastAction: "none" });
  const [error, setError] = useState<string | null>(null);

  const run = async (action: Action, fn: () => Promise<AppState>) => {
    // Captured before the request: what the user saw when they acted.
    const prev = state;
    try {
      setError(null);
      const next = await fn();
      setState(next);
      trackSuccess(action, prev, next);
    } catch (e) {
      const errorMessage = (e as Error).message;
      setError(errorMessage);
      // Non-2xx response or network/CORS error. One event for every action, so
      // failure rates can be segmented by `action`.
      trackEvent("demo-action-failed", { action, errorMessage });
    }
  };

  useEffect(() => {
    run("load", api.getState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 480, margin: "4rem auto", textAlign: "center" }}>
      <h1>QAWolf Demo</h1>

      <p data-testid="counter-value" style={{ fontSize: "3rem", margin: "1rem 0" }}>
        {state.counter}
      </p>
      <p data-testid="last-action" style={{ color: "#666" }}>
        Last action: {state.lastAction}
      </p>

      <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
        <button data-testid="btn-increment" onClick={() => run("increment", api.increment)}>
          Increment
        </button>
        <button data-testid="btn-qaw-1798844403379" onClick={() => run("qaw-1798844403379", api.increment)}>
          QAW 1798844403379
        </button>
        <button data-testid="btn-qaw-1798757267217" onClick={() => run("qaw-1798757267217", api.increment)}>
          QAW 1798757267217
        </button>
        <button data-testid="btn-qaw-1798671332271" onClick={() => run("qaw-1798671332271", api.increment)}>
          QAW 1798671332271
        </button>
        <button data-testid="btn-qaw-1798586396814" onClick={() => run("qaw-1798586396814", api.increment)}>
          QAW 1798586396814
        </button>
        <button data-testid="btn-qaw-1798585638537" onClick={() => run("qaw-1798585638537", api.increment)}>
          QAW 1798585638537
        </button>
        <button data-testid="btn-qaw-1798504336594" onClick={() => run("qaw-1798504336594", api.increment)}>
          QAW 1798504336594
        </button>
        <button data-testid="btn-qaw-1798239292377" onClick={() => run("qaw-1798239292377", api.increment)}>
          QAW 1798239292377
        </button>
        <button data-testid="btn-qaw-1798152284537" onClick={() => run("qaw-1798152284537", api.increment)}>
          QAW 1798152284537
        </button>
        <button data-testid="btn-qaw-1798067139460" onClick={() => run("qaw-1798067139460", api.increment)}>
          QAW 1798067139460
        </button>
        <button data-testid="btn-qaw-1797979500910" onClick={() => run("qaw-1797979500910", api.increment)}>
          QAW 1797979500910
        </button>
        <button data-testid="btn-qaw-1797894266870" onClick={() => run("qaw-1797894266870", api.increment)}>
          QAW 1797894266870
        </button>
        <button data-testid="btn-qaw-1797634157181" onClick={() => run("qaw-1797634157181", api.increment)}>
          QAW 1797634157181
        </button>
        <button data-testid="btn-qaw-1797548729029" onClick={() => run("qaw-1797548729029", api.increment)}>
          QAW 1797548729029
        </button>
        <button data-testid="btn-qaw-1797461855441" onClick={() => run("qaw-1797461855441", api.increment)}>
          QAW 1797461855441
        </button>
        <button data-testid="btn-qaw-1797375267958" onClick={() => run("qaw-1797375267958", api.increment)}>
          QAW 1797375267958
        </button>
        <button data-testid="btn-qaw-1797288977302" onClick={() => run("qaw-1797288977302", api.increment)}>
          QAW 1797288977302
        </button>
        <button data-testid="btn-qaw-1797036695083" onClick={() => run("qaw-1797036695083", api.increment)}>
          QAW 1797036695083
        </button>
        <button data-testid="btn-qaw-1796943705487" onClick={() => run("qaw-1796943705487", api.increment)}>
          QAW 1796943705487
        </button>
        <button data-testid="btn-qaw-1796858291091" onClick={() => run("qaw-1796858291091", api.increment)}>
          QAW 1796858291091
        </button>
        <button data-testid="btn-qaw-1796771552763" onClick={() => run("qaw-1796771552763", api.increment)}>
          QAW 1796771552763
        </button>
        <button data-testid="btn-qaw-1796684478663" onClick={() => run("qaw-1796684478663", api.increment)}>
          QAW 1796684478663
        </button>
        <button data-testid="btn-qaw-1796424728730" onClick={() => run("qaw-1796424728730", api.increment)}>
          QAW 1796424728730
        </button>
        <button data-testid="btn-qaw-1796339240639" onClick={() => run("qaw-1796339240639", api.increment)}>
          QAW 1796339240639
        </button>
        <button data-testid="btn-qaw-1796252169081" onClick={() => run("qaw-1796252169081", api.increment)}>
          QAW 1796252169081
        </button>
        <button data-testid="btn-qaw-1796166699450" onClick={() => run("qaw-1796166699450", api.increment)}>
          QAW 1796166699450
        </button>
        <button data-testid="btn-qaw-1796079574297" onClick={() => run("qaw-1796079574297", api.increment)}>
          QAW 1796079574297
        </button>
        <button data-testid="btn-qaw-1795820136747" onClick={() => run("qaw-1795820136747", api.increment)}>
          QAW 1795820136747
        </button>
        <button data-testid="btn-qaw-1795733901149" onClick={() => run("qaw-1795733901149", api.increment)}>
          QAW 1795733901149
        </button>
        <button data-testid="btn-qaw-1795647205494" onClick={() => run("qaw-1795647205494", api.increment)}>
          QAW 1795647205494
        </button>
        <button data-testid="btn-qaw-1795560810297" onClick={() => run("qaw-1795560810297", api.increment)}>
          QAW 1795560810297
        </button>
        <button data-testid="btn-qaw-1795474698437" onClick={() => run("qaw-1795474698437", api.increment)}>
          QAW 1795474698437
        </button>
        <button data-testid="btn-qaw-1795215578054" onClick={() => run("qaw-1795215578054", api.increment)}>
          QAW 1795215578054
        </button>
        <button data-testid="btn-qaw-1795128657940" onClick={() => run("qaw-1795128657940", api.increment)}>
          QAW 1795128657940
        </button>
        <button data-testid="btn-qaw-1795042351995" onClick={() => run("qaw-1795042351995", api.increment)}>
          QAW 1795042351995
        </button>
        <button data-testid="btn-qaw-1794956057871" onClick={() => run("qaw-1794956057871", api.increment)}>
          QAW 1794956057871
        </button>
        <button data-testid="btn-qaw-1794870025476" onClick={() => run("qaw-1794870025476", api.increment)}>
          QAW 1794870025476
        </button>
        <button data-testid="btn-qaw-1794610483828" onClick={() => run("qaw-1794610483828", api.increment)}>
          QAW 1794610483828
        </button>
        <button data-testid="btn-qaw-1794524903984" onClick={() => run("qaw-1794524903984", api.increment)}>
          QAW 1794524903984
        </button>
        <button data-testid="btn-qaw-1794484947178" onClick={() => run("qaw-1794484947178", api.increment)}>
          QAW 1794484947178
        </button>
        <button data-testid="btn-qaw-1794475807043" onClick={() => run("qaw-1794475807043", api.increment)}>
          QAW 1794475807043
        </button>
        <button data-testid="btn-qaw-1794447478204" onClick={() => run("qaw-1794447478204", api.increment)}>
          QAW 1794447478204
        </button>
        <button data-testid="btn-qaw-1794444577345" onClick={() => run("qaw-1794444577345", api.increment)}>
          QAW 1794444577345
        </button>
        <button data-testid="btn-qaw-1794443102019" onClick={() => run("qaw-1794443102019", api.increment)}>
          QAW 1794443102019
        </button>
        <button data-testid="btn-qaw-1794442429136" onClick={() => run("qaw-1794442429136", api.increment)}>
          QAW 1794442429136
        </button>
        <button data-testid="btn-qaw-1794441753192" onClick={() => run("qaw-1794441753192", api.increment)}>
          QAW 1794441753192
        </button>
        <button data-testid="btn-qaw-1794350206565" onClick={() => run("qaw-1794350206565", api.increment)}>
          QAW 1794350206565
        </button>
        <button data-testid="btn-qaw-1794265016531" onClick={() => run("qaw-1794265016531", api.increment)}>
          QAW 1794265016531
        </button>
        <button data-testid="btn-qaw-1794004303339" onClick={() => run("qaw-1794004303339", api.increment)}>
          QAW 1794004303339
        </button>
        <button data-testid="btn-qaw-1793921221847" onClick={() => run("qaw-1793921221847", api.increment)}>
          QAW 1793921221847
        </button>
        <button data-testid="btn-qaw-1793840977845" onClick={() => run("qaw-1793840977845", api.increment)}>
          QAW 1793840977845
        </button>
        <button data-testid="btn-qaw-1793745243874" onClick={() => run("qaw-1793745243874", api.increment)}>
          QAW 1793745243874
        </button>
        <button data-testid="btn-qaw-1793660954995" onClick={() => run("qaw-1793660954995", api.increment)}>
          QAW 1793660954995
        </button>
        <button data-testid="btn-qaw-1793660685881" onClick={() => run("qaw-1793660685881", api.increment)}>
          QAW 1793660685881
        </button>
        <button data-testid="btn-qaw-1793660387132" onClick={() => run("qaw-1793660387132", api.increment)}>
          QAW 1793660387132
        </button>
        <button data-testid="btn-qaw-1793396845276" onClick={() => run("qaw-1793396845276", api.increment)}>
          QAW 1793396845276
        </button>
        <button data-testid="btn-qaw-1793311035332" onClick={() => run("qaw-1793311035332", api.increment)}>
          QAW 1793311035332
        </button>
        <button data-testid="btn-qaw-1793223333390" onClick={() => run("qaw-1793223333390", api.increment)}>
          QAW 1793223333390
        </button>
        <button data-testid="btn-qaw-1793137526608" onClick={() => run("qaw-1793137526608", api.increment)}>
          QAW 1793137526608
        </button>
        <button data-testid="btn-qaw-1793050266000" onClick={() => run("qaw-1793050266000", api.increment)}>
          QAW 1793050266000
        </button>
        <button data-testid="btn-qaw-1792790937385" onClick={() => run("qaw-1792790937385", api.increment)}>
          QAW 1792790937385
        </button>
        <button data-testid="btn-qaw-1792704980746" onClick={() => run("qaw-1792704980746", api.increment)}>
          QAW 1792704980746
        </button>
        <button data-testid="btn-qaw-1792618050475" onClick={() => run("qaw-1792618050475", api.increment)}>
          QAW 1792618050475
        </button>
        <button data-testid="btn-qaw-1792532017110" onClick={() => run("qaw-1792532017110", api.increment)}>
          QAW 1792532017110
        </button>
        <button data-testid="btn-qaw-1792445065173" onClick={() => run("qaw-1792445065173", api.increment)}>
          QAW 1792445065173
        </button>
        <button data-testid="btn-qaw-1792185869083" onClick={() => run("qaw-1792185869083", api.increment)}>
          QAW 1792185869083
        </button>
        <button data-testid="btn-qaw-1792099596384" onClick={() => run("qaw-1792099596384", api.increment)}>
          QAW 1792099596384
        </button>
        <button data-testid="btn-qaw-1792013435604" onClick={() => run("qaw-1792013435604", api.increment)}>
          QAW 1792013435604
        </button>
        <button data-testid="btn-qaw-1791926404268" onClick={() => run("qaw-1791926404268", api.increment)}>
          QAW 1791926404268
        </button>
        <button data-testid="btn-qaw-1791844957131" onClick={() => run("qaw-1791844957131", api.increment)}>
          QAW 1791844957131
        </button>
        <button data-testid="btn-qaw-1791844645710" onClick={() => run("qaw-1791844645710", api.increment)}>
          QAW 1791844645710
        </button>
        <button data-testid="btn-qaw-1791844150895" onClick={() => run("qaw-1791844150895", api.increment)}>
          QAW 1791844150895
        </button>
        <button data-testid="btn-qaw-1791512096539" onClick={() => run("qaw-1791512096539", api.increment)}>
          QAW 1791512096539
        </button>
        <button data-testid="btn-qaw-1791498793577" onClick={() => run("qaw-1791498793577", api.increment)}>
          QAW 1791498793577
        </button>
        <button data-testid="btn-qaw-1791494775412" onClick={() => run("qaw-1791494775412", api.increment)}>
          QAW 1791494775412
        </button>
        <button data-testid="btn-qaw-1791489009115" onClick={() => run("qaw-1791489009115", api.increment)}>
          QAW 1791489009115
        </button>
        <button data-testid="btn-qaw-1791486125245" onClick={() => run("qaw-1791486125245", api.increment)}>
          QAW 1791486125245
        </button>
                    <button data-testid="btn-divide" onClick={() => run("divide", api.decrement)}>
                      Divide
                    </button>
                    <button data-testid="btn-multiply" onClick={() => run("multiply", api.increment)}>
                      Multiply
                    </button>
        <button data-testid="btn-decrement" onClick={() => run("decrement", api.decrement)}>
          Decrement
        </button>
        <button data-testid="btn-reset" onClick={() => run("reset", api.reset)}>
          Reset
        </button>
        <button data-testid="btn-refresh" onClick={() => run("refresh", api.getState)}>
          Refresh
        </button>
      </div>

      {error && (
        <p data-testid="error" style={{ color: "crimson", marginTop: 16 }}>
          {error}
        </p>
      )}
    </main>
  );
}

import { useState } from 'react'

type Result = {
  rate: number
  agentflight: number
  baseline: number
}

const RUNS = 120

/** Completed runs out of 120, from docs/results.md in the AgentFlight repository. */
const RESULTS: Array<Result> = [
  { rate: 0, agentflight: 120, baseline: 90 },
  { rate: 5, agentflight: 106, baseline: 76 },
  { rate: 10, agentflight: 94, baseline: 63 },
  { rate: 20, agentflight: 70, baseline: 49 },
]

function Figure({ name, completed }: { name: string; completed: number }) {
  return (
    <div className="figure">
      <p className="figure-value" key={completed}>
        {Math.round((completed / RUNS) * 100)}%
      </p>
      <p>
        <strong>{name}</strong> finished {completed} of {RUNS} runs
      </p>
    </div>
  )
}

export function AgentFlight() {
  const [result, setResult] = useState<Result>(RESULTS[1])

  return (
    <section className="section flight" id="agentflight" data-field="pink">
      <div className="split">
        <h2 className="head" data-reveal>
          Break it and see
        </h2>
        <div className="stack" data-reveal>
          <p className="lead">
            AgentFlight is my Go runtime for AI agents. It writes every step to
            a durable log, so a run that dies can pick up where it stopped.
          </p>
          <a
            className="link-plain"
            href="https://github.com/Vaibhavee89/AgentFlight"
            target="_blank"
            rel="noreferrer"
          >
            Read the code
          </a>
        </div>
      </div>

      <fieldset className="rates" data-reveal>
        <legend>Tool and model calls that fail</legend>
        {RESULTS.map((option) => (
          <label key={option.rate}>
            <input
              type="radio"
              name="rate"
              value={option.rate}
              checked={option.rate === result.rate}
              onChange={() => setResult(option)}
            />
            <span>{option.rate}%</span>
          </label>
        ))}
      </fieldset>

      <div className="figures" aria-live="polite" data-reveal>
        <Figure name="AgentFlight" completed={result.agentflight} />
        <Figure name="A plain agent loop" completed={result.baseline} />
      </div>

      <div className="flight-proof">
        <figure className="shutter" data-reveal>
          <img
            src="/assets/projects/agentflight-timeline.webp"
            alt="AgentFlight run timeline: a tool call times out, is retried, and the run completes"
            width="1200"
            height="760"
          />
        </figure>
        <div className="stack">
          <p data-reveal>
            Kill a run halfway and AgentFlight recovered 30 of 30, repeating no
            finished tool call. The plain loop recovered 20 of 30 and repeated
            30 calls.
          </p>
          <p data-reveal>
            Twelve tasks, ten runs each, the same seeded faults for both. Part
            of the plain loop’s gap is the grading: two tasks read an event log
            it doesn’t keep.
          </p>
        </div>
      </div>
    </section>
  )
}

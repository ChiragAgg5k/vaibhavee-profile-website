type Group = {
  name: string
  items: string
}

const GROUPS: Array<Group> = [
  {
    name: 'Languages',
    items: 'Python, TypeScript, Go, C++, Bash, and Rust in progress',
  },
  {
    name: 'AI and ML',
    items:
      'LangChain, LlamaIndex, CrewAI, MCP, Nvidia NIM, Groq, GPT-5, Gemini, PyTorch, TensorFlow, scikit-learn',
  },
  {
    name: 'Cloud',
    items: 'AWS, Azure, GCP, Kubernetes, Rancher, Docker, Temporal, Piston',
  },
  {
    name: 'Backend and data',
    items:
      'FastAPI, Flask, Django, Node, Next.js, MongoDB, MySQL, Supabase, pandas, Burp',
  },
]

export function Tools() {
  return (
    <section className="section tools" id="tools" data-field="dusk">
      <h2 className="head" data-reveal>
        What I reach for
      </h2>
      <dl>
        {GROUPS.map((group) => (
          <div key={group.name} data-reveal>
            <dt>{group.name}</dt>
            <dd className="lead">{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

import { useEffect, useState } from "react";

import { api } from "./services/api";

function App() {
  const [agents, setAgents] = useState<any[]>([]);

  const loadAgents = async () => {
    const res = await api.get("/agents");

    setAgents(res.data);
  };

  useEffect(() => {
    loadAgents();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Call Center Dashboard</h1>

      <div className="grid gap-4">
        {agents.map((agent) => (
          <div key={agent.id} className="border p-4 rounded">
            <div>{agent.name}</div>

            <div>{agent.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

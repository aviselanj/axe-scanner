"use client";

import { useEffect, useState } from "react";
import axe from "axe-core";

export default function HomePage() {
  const [violations, setViolations] = useState<axe.Result[]>([]);

  useEffect(() => {
    async function runAxe() {
      const results = await axe.run(document);
      setViolations(results.violations);
    }

    runAxe();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Accessibility Scanner</h1>

      {violations.length === 0 ? (
        <p className="text-green-600">✅ No accessibility violations found!</p>
      ) : (
        <div>
          <p className="text-red-600">
            ⚠ Found {violations.length} accessibility issues:
          </p>
          <ul className="list-disc pl-6 mt-2">
            {violations.map((v, i) => (
              <li key={i} className="mb-3">
                <strong>{v.id}</strong>: {v.description}
                <ul className="list-disc pl-6 text-sm text-gray-700">
                  {v.nodes.map((node, j) => (
                    <li key={j}>{node.html}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}

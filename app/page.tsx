// app/page.tsx
import React from "react";

export default function Home(): JSX.Element {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-16">
      <div className="max-w-4xl mx-auto space-y-16">

        {/* HERO */}
        <section className="space-y-4">
          <h1 className="text-4xl font-bold">Mahboob H. Chowdhury</h1>
          <h2 className="text-xl text-gray-700">
            Senior Software Engineer · AI Systems & Backend Engineering
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            I design and deploy production-ready backend and AI-driven systems,
            with a focus on clarity, reliability, and real-world usability.
          </p>
        </section>

        {/* FEATURED PROJECT */}
        <section className="space-y-6">
          <h3 className="text-2xl font-semibold">Featured Project</h3>
          <div className="space-y-3">
            <h4 className="text-xl font-medium">
              AI Agent Platform for Structured Knowledge Generation
            </h4>
            <p className="text-gray-700">
              Built an end-to-end AI agent system that converts natural language
              prompts into structured, domain-specific technical explanations.
              The platform exposes a production REST API and a lightweight web
              interface, demonstrating reliable LLM orchestration and clean
              system boundaries.
            </p>
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="space-y-4">
          <h3 className="text-2xl font-semibold">Architecture Overview</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <strong>Backend API (Render):</strong> FastAPI service handling
              prompt processing, agent orchestration, and response formatting.
            </li>
            <li>
              <strong>AI Layer:</strong> Structured prompt pipeline optimized
              for expert-level, deterministic outputs.
            </li>
            <li>
              <strong>Frontend (Vercel):</strong> Minimal UI for submitting
              prompts and rendering responses.
            </li>
            <li>
              <strong>Deployment:</strong> Cloud-hosted with production-style
              configuration and separation of concerns.
            </li>
          </ul>
        </section>

        {/* LIVE DEMO */}
        <section className="space-y-4">
          <h3 className="text-2xl font-semibold">Live System Demo</h3>
          <div className="bg-gray-50 border rounded-lg p-4 space-y-3">
            <p className="font-medium">Sample Prompt</p>
            <p className="italic text-gray-700">
              “Provide a Python learning tutorial example for a Java expert.”
            </p>

            <p className="font-medium pt-2">System Output</p>
            <p className="text-gray-700">
              The deployed agent generates a structured, comparative tutorial
              tailored for experienced Java developers, emphasizing Pythonic
              idioms, type hints, data structures, and deployment best practices.
            </p>

            <p className="text-sm text-gray-500 pt-2">
              Output generated via deployed AI agent pipeline.
            </p>
          </div>

          <div className="flex gap-4 pt-2">
            <a
              href="https://mhc-web-chi.vercel.app/"
              className="text-blue-600 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Web Interface
            </a>
            <a
              href="https://mhc-api-python.onrender.com/docs"
              className="text-blue-600 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              API Endpoint
            </a>
          </div>
        </section>

        {/* TECH STACK */}
        <section className="space-y-4">
          <h3 className="text-2xl font-semibold">Technology Stack</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Python (FastAPI)</li>
            <li>LLM-based agent orchestration</li>
            <li>RESTful API design</li>
            <li>Render (backend deployment)</li>
            <li>Vercel (frontend deployment)</li>
          </ul>
        </section>

        {/* LINKS */}
        <section className="space-y-2">
          <h3 className="text-2xl font-semibold">Links</h3>
          <ul className="space-y-1 text-blue-600">
            <li>
              <a href="https://github.com/mahboob1" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/mahboob-chowdhury-1488524" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:mhcl@msn.com">Email</a>
            </li>
          </ul>
        </section>

      </div>
    </main>
  );
}

"use client";

import { useState } from "react";

type Session = {
  id: string;
  name: string;
  type: string;
  message: string;
  date: string;
};

export default function Page() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("General Counseling");
  const [message, setMessage] = useState("");

  const submitSession = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: Session = {
      id: Date.now().toString(),
      name: name || "Anonymous",
      type,
      message: message || "No message",
      date: new Date().toLocaleString(),
    };
    setSessions([newSession, ...sessions]);
    setName("");
    setType("General Counseling");
    setMessage("");
  };

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-purple-600">
        Online Counseling & Therapy
      </h1>

      {/* Session Form */}
      <form
        onSubmit={submitSession}
        className="bg-white p-6 rounded-xl shadow space-y-4 mb-8"
      >
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option>General Counseling</option>
          <option>Stress Management</option>
          <option>Relationship Therapy</option>
          <option>Career Counseling</option>
        </select>

        <textarea
          placeholder="Describe your issue or message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Submit Session
        </button>
      </form>

      {/* Sessions List */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Submitted Sessions</h2>
        {sessions.length === 0 && (
          <p className="text-gray-500 text-sm">No sessions submitted yet.</p>
        )}
        <ul className="space-y-3">
          {sessions.map((s) => (
            <li
              key={s.id}
              className="p-4 border rounded-lg flex flex-col gap-1"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-lg">{s.name}</h3>
                <span className="px-2 py-1 text-xs rounded-full bg-purple-500 text-white">
                  {s.type}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{s.message}</p>
              <span className="text-gray-400 text-xs">{s.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

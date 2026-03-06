"use client";
import { error } from "console";
import { useEffect, useState } from "react";
import { json } from "stream/consumers";
type Task = {
  id: string;
  title: string;
  status: string;
  description: string | null;
};
export default function TaskList() {
  const [List, setList] = useState<Task[]>([]);
  const [selected, setselected] = useState<Task | null>(null);
  useEffect(() => {
    const fetcData = async () => {
      //   const user = await auth()
      //  const id = user?.user?.id
      const res = await fetch("/api/tasks/", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      setList(data);
    };
    fetcData();
  }, []);
  async function handleSave(){
    const updated = await fetch(`/api/tasks/${selected?.id}`,{
        method:"PUT",
        headers:{"Application-Type": "application/json"},
        body: JSON.stringify(selected)
    })
    
  }
  async function handleEdit(id: string) {
    const task = List.find((t) => t.id === id);
    if (!task) {
      return;
    }

    setselected(task);
  }
  return (
    <div className="flex flex-col gap-3 mt-6">
      {List.map((task) => (
        <div
          key={task.id}
          className="bg-white rounded-lg shadow-sm p-4 border border-gray-100"
        >
          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-800">{task.title}</p>
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                task.status === "DONE"
                  ? "bg-green-100 text-green-700"
                  : task.status === "IN_PROGRESS"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
              }`}
            >
              {task.status}
            </span>
          </div>
          {selected?.id === task.id ? (
            <div className="mt-2 flex flex-col gap-2">
              <input
                value={selected.title}
                onChange={(e) =>
                  setselected({ ...selected, title: e.target.value })
                }
                className="border p-1 rounded"
              />
              <input
                value={selected.description ?? ""}
                onChange={(e) =>
                  setselected({ ...selected, description: e.target.value })
                }
                className="border p-1 rounded"
              />
              <button onClick={() => handleSave()}>Save</button>
              <button onClick={() => setselected(null)}>Cancel</button>
            </div>
          ) : null}
          {task.description && (
            <p className="text-sm text-gray-500 mt-1">{task.description}</p>
          )}
          <button onClick={() => handleEdit(task.id)}>Edit pruy</button>
        </div>
      ))}
    </div>
  );
}

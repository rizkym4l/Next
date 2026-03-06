"use client"
import TaskForm from "@/components/TaskForm"
import TaskList from "@/components/TaskList"
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      <p className="text-gray-500 mt-2">Task kamu akan muncul di sini.</p>
      <TaskForm/>
      <TaskList></TaskList>
    </div>
  )
}

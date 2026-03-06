"use client";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel,
} from "@/components/ui/select";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
export default function TaskForm() {
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [status, setStatus] = useState("TODO");
    const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const req = {
        title,
        description,
        status
    }
    const result = await fetch("/api/tasks",
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({title,description,status})
        }
    )
    
    if (result.ok) {
        router.push("/dashboard")
    }else{
        return "error when Creating"
    }
  }
  return (
    <form onSubmit={(e) => handleSubmit(e)}>
      <Input
        value={title}
        onChange={(e) => settitle(e.target.value)}
        type="string"
      ></Input>
      <Input
        value={description}
        onChange={(e) => setdescription(e.target.value)}
        type="string"
      ></Input>
      <Select value={status} onValueChange={(value) => setStatus(value)}>
        <SelectTrigger className="w-full max-w-48">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Todo</SelectLabel>
            <SelectItem value="TODO">todo</SelectItem>
            <SelectItem value="IN_PROGRESS">in progress</SelectItem>
            <SelectItem value="DONE">done</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button type="submit">Submit</Button>
    </form>
  );
}

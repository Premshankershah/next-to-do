
"use client";
import TaskList from "@/src/component/TaskList";
import { useState } from "react";


type props = {};
export interface Task {
  title: string;
 iscompleted: boolean;
}

export default function taskpage({}: props) {

  const[task,setTask] = useState <Task[]>([]);
  return (
  <div>
    <h1 className="text-2xl  text-center font-bold">Task List</h1>
      <TaskList
        tasklist={task}
        setTasks={setTask}
      />
    </div>
  );
}


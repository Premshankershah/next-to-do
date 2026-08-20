import { Dispatch, SetStateAction, useState } from "react";
import { Task } from "../app/page";


type Props = {
    tasklist: Task[];
    setTasks: Dispatch<SetStateAction<Task[]>>
};

export default function TaskList({ tasklist, setTasks }: Props) {
    const [input, setInput] = useState("");
    function addTask() {
        //    input khali xa ki xaina check garna trim use garako
        if (input.trim() === "") {
            return;
        }

        // new task add garako
        const newTask: Task = {
            title: input,
            iscompleted: false,
        };
        // setTasks function call garyera old task list ma new task list add garyako
        setTasks((prevTasks) => [...prevTasks, newTask]);
        setInput("");
    }

    function completeTask(index: number) {
        //   task list ko copy banayera render garna spread operator use garako
        const updatedTasks = [...tasklist];
        // check garako task complete xa ki xaina yedi xa vane ! use garera complete task lai incomplete  garako  for eg: !false =true or !true = false
        updatedTasks[index].iscompleted =
            !updatedTasks[index].iscompleted;
        // naya task lai setTasks ma update garako
        setTasks(updatedTasks);
    }

    return (
        <>
            <div className="w-full max-w-md mx-auto mt-10">
                <div className="flex gap-2">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter task"
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        onClick={addTask}
                        className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600"
                    >
                        Add Task
                    </button>
                </div>


                <ul className="mt-6 space-y-3">
                    {tasklist.map((task, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-between bg-white border border-gray-200 px-4 py-4 rounded-xl shadow-sm hover:shadow-md transition"
                        >
                            <div>
                                <p
                                    className={`font-medium ${task.iscompleted
                                        ? "text-green-500 line-through"
                                        : "text-red-500"
                                        }`}
                                >
                                    {task.title}
                                </p>

                                <span
                                    className={`text-sm ${task.iscompleted
                                        ? "text-green-600"
                                        : "text-gray-500"
                                        }`}
                                >
                                    {task.iscompleted ? "Completed" : "Pending"}
                                </span>
                            </div>


                            <button
                                onClick={() => completeTask(index)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition ${task.iscompleted
                                    ? "bg-gray-500 hover:bg-gray-600"
                                    : "bg-green-500 hover:bg-green-600"
                                    }`}
                            >
                                {task.iscompleted ? "Undo" : "Complete"}
                            </button>
                        </li>
                    ))}
                </ul>

            </div>
        </>
    );
}

// using settask 
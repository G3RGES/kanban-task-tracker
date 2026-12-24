import { useState } from "react";
import AddTask from "./components/AddTask";
import Todo from "./components/Todo";
import { useDrop } from "react-dnd";

const loadTaskList = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("taskList") ?? "[]");
    if (!Array.isArray(parsed)) return [];
    // Older saved tasks have no id; assign a stable one for React keys/drag.
    return parsed.map((task, index) => ({
      ...task,
      id: task.id ?? `${task.timestamp}-${index}`,
    }));
  } catch {
    return [];
  }
};

function App() {
  const [taskList, setTaskList] = useState(loadTaskList);
  const [completed, setCompleted] = useState([]);

  const addToCompleted = (
    id,
    projectName,
    taskDescription,
    timestamp,
    duration
  ) => {
    const moveTask = taskList.filter((task) => id === task.id);
    setCompleted((completed) => [
      ...completed,
      { id, moveTask, projectName, taskDescription, timestamp, duration },
    ]);
  };

  const [, drop] = useDrop(
    () => ({
      accept: "todo",
      drop: (item) =>
        addToCompleted(
          item.id,
          item.projectName,
          item.taskDescription,
          item.timestamp,
          item.duration
        ),
      collect: (monitor) => ({
        isOver: !!monitor.isOver(),
      }),
    }),
    [taskList]
  );

  return (
    <>
      <h1 className="text-3xl font-bold text-center my-3 py-4 px-6">
        Kanban Task Tracker
      </h1>
      <p className="text-xl pl-6">Hi there, </p>
      <div className="flex flex-row items-center ">
        <p className="text-xl pl-6"> Click </p>
        <AddTask taskList={taskList} setTaskList={setTaskList} />
        <p className="text-xl my-2">to add a new task </p>
      </div>
      <div className="flex flex-row">
        <div className="w-full">
          <h2
            className="bg-[#D4BDAC] my-4 ml-6 text-xl w-3/4 max-w-lg font-semibold text-center
        rounded-lg py-2 px-4"
          >
            To Do:
          </h2>

          <div className="ml-6 flex flex-col-reverse">
            {taskList.map((task, idx) => (
              <Todo
                key={task.id}
                task={task}
                index={idx}
                taskList={taskList}
                setTaskList={setTaskList}
              />
            ))}
          </div>
        </div>

        <div className="w-full flex flex-col" ref={drop}>
          <h2
            className="bg-[#D4BDAC] my-4 text-xl w-3/4 max-w-lg font-semibold text-center
        rounded-lg py-2 px-4"
          >
            Completed:
          </h2>
          {completed.map((task, idx) => (
            <Todo
              key={task.id}
              task={task}
              index={idx}
              taskList={taskList}
              setTaskList={setTaskList}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;

import { useRef, useState } from "react";

export default function DndNative() {
  const initialTasks = {
    Backlog: [
      "Add dark/light theme switcher",
      "Implement password strength meter",
      "Add admin dashboard with analytics",
      "Introduce notifications for user events",
      "Implement file/image upload",
      "Support multi-language/localization",
      "Add pagination and search filters",
      "Add user role management",
      "Export data as CSV/PDF",
    ],

    Todo: [
      "Set up MongoDB schema models",
      "Design REST API endpoints",
      "Configure environment variables",
      "Implement user registration & login (JWT)",
      "Set up Redux (or Context API) for global state",
      "Create responsive UI layout (Navbar, Sidebar, etc.)",
      "Set up socket.io for real-time updates",
      "Add input validation (frontend/backend)",
    ],

    "In Progress": [
      "Develop chat module with real-time messaging",
      "Implement authentication guard on routes",
      "Set up real-time user presence indicator",
      "Style profile and settings pages",
      "Integrate cloud storage (e.g., Cloudinary, S3)",
    ],

    Completed: [
      "Initialize project with Vite + React + Tailwind",
      "Set up Express server with basic routes",
      "Connect MongoDB with Mongoose",
      "Create project folder structure",
      "Create landing page with feature overview",
      "Deploy backend to Render / Railway",
      "Deploy frontend to Vercel / Netlify",
      "Configure CORS and middleware",
      "Create reusable UI components (Button, Card, Modal)",
    ],
  };

  const [tasks, setTask] = useState(() => initialTasks);

  const dragItem = useRef();
  const dragContainer = useRef();

  function handleDragStart(e, dragedTask, sourceContainer) {
    e.target.style.borderColor = "pink";
    e.target.style.opacity = "0.5";

    dragContainer.current = sourceContainer;
    dragItem.current = dragedTask;
  }

  function handleDragEnd(e, task, container) {
    e.target.style.borderColor = "rgba(100,100,100,0.5)";
    e.target.style.opacity = "1";
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleContainerDrop(e, targetContainer) {
    const item = dragItem.current;
    const sourceContainer = dragContainer.current;

    setTask((prevTasks) => {
      const newTask = { ...prevTasks };

      newTask[sourceContainer] = newTask[sourceContainer].filter(
        (task) => task != item
      );

      newTask[targetContainer] = [...newTask[targetContainer], item];

      return newTask;
    });
  }

  function slugifyString(str) {
    return str.toLowerCase().trim().replace(/\s+/g, "-");
  }

  return (
    <div className="kanban-board">
      {Object.keys(tasks).map((container, index) => {
        return (
          <div
            key={index}
            className={`taskColums ${slugifyString(container)}`}
            onDrop={(e) => handleContainerDrop(e, container)}
            onDragOver={handleDragOver}
          >
            <h4>{container}</h4>

            {tasks[container].map((task, idx) => {
              return (
                <div
                  key={idx}
                  className="task-item"
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, task, container)}
                  onDragEnd={(e) => handleDragEnd(e, task, container)}
                >
                  {task}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

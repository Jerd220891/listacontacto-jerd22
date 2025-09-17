import React, { useState } from "react";

function Home() {
  const [task, setTask] = useState("");        // Estado para la tarea actual
  const [tasks, setTasks] = useState([]);      // Estado para la lista de tareas

  // Agregar tarea
  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return; // Evita tareas vacías
    setTasks([...tasks, task]);
    setTask(""); // Limpiar input
  };

  // Eliminar tarea por índice
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px"}}>
		<h1 className="text-center mb-4">Lista de Tareas</h1>

		<form onSubmit={addTask} className="d-flex mb-3">
			<input
			type="text"
			className="form-control"
			placeholder="Escribe una tarea..."
			value={task}
			onChange={(e) => setTask(e.target.value)}
			/>
			<button type="submit" className="btn btn-primary ms-2">
				Agregar
			</button>
		</form>

		<ul className="list-group">
			{tasks.map((t, index, ) => (
				<li 
				key={index}
				className="list-group-item d-flex justify-content-between align-items-center">
					{t}
				<button
				className="btn btn-danger btn-sm"
				onClick={() => deleteTask (index)}>
					Eliminar
				</button>
				</li>
			))}
		</ul>

		{tasks.length === 0 && (
			<p className="text-muted text-center mt-3">No hay tareas pendientes</p>
		)}
	</div>
  );
}

export default Home;

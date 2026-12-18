import React from 'react'
import DoneTask from './DoneTask';
import EditTask from './EditTask';
import DeleteTask from './DeleteTask';

const TodoModel = ({task}) => {
  return (
    <div
      className={`d-flex justify-content-between align-items-center  border p-2 rounded ${
        task.isDone ? "bg-success-subtle" : "bg-white"
      }`}
    >
      <div>
        <h6>{task.title}</h6>
        <h4>{task.description}</h4>
      </div>
      <div className="d-flex align-items-center gap-2">
        <DoneTask task={task} />
        <EditTask task={task} />
        <DeleteTask task={task} />
      </div>
    </div>
  );
}

export default TodoModel
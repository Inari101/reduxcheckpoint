import React from 'react'
import { useSelector } from 'react-redux'

const Score = () => {
  const taskList = useSelector((state) => state.taskList)
  let total = taskList.length;
  let doneTasks = taskList.filter(task => task.isDone).length
  return (
    <h4>
      Score: {doneTasks} / {total}
    </h4>
  );
}

export default Score
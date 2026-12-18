import React from 'react'
import { Button } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { done_task } from '../JS/Actions'

const DoneTask = ({task}) => {
    const dispatch = useDispatch()
  return (
    <Button onClick={()=> dispatch(done_task(task.id))}>
        {task.isDone ? "Undone" : "Done"}
    </Button>
  )
}

export default DoneTask
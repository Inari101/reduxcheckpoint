import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { add_task } from '../JS/Actions';

const AddTask = () => {
      const [show, setShow] = useState(false);
      const dispatch = useDispatch()
      const [title, setTitle] = useState("")
      const [description, setDescription] = useState("")

      const handleTitle = (e) => setTitle(e.target.value)

      const handleDescription = (e) => setDescription(e.target.value)

      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);

      const handleAddTask = () => {
        const newTask = {
          id: Math.floor(Math.random() * 10000),
          title,
          description,
          isDone: false
        }
        dispatch(add_task(newTask))
        handleClose()
      }
  return (
    <>
      <Button variant="dark" onClick={handleShow}>
        Add task
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Adding new task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Do something..."
                autoFocus
                onChange={handleTitle}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                onChange={handleDescription}
                as="textarea"
                rows={3}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={()=> handleAddTask()}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddTask
import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';
import { MdOutlineEdit } from 'react-icons/md';
import { useDispatch } from 'react-redux';
import { edit_task } from '../JS/Actions';

const EditTask = ({task}) => {
        const [show, setShow] = useState(false);

              const dispatch = useDispatch();
              const [title, setTitle] = useState(task.title);
              const [description, setDescription] = useState(task.description);

              const handleTitle = (e) => setTitle(e.target.value);

              const handleDescription = (e) => setDescription(e.target.value);
              const handleClose = () => setShow(false);
              const handleShow = () => setShow(true);

                    const handleEditTask = () => {
                      dispatch(edit_task(task.id, title, description));
                      handleClose();
                    };
  return (
    <>
      <Button variant="outline-dark" onClick={handleShow}>
        <MdOutlineEdit />
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Editing task</Modal.Title>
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
                value={title}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                onChange={handleDescription}
                value={description}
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
          <Button variant="primary" onClick={() => handleEditTask()}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default EditTask
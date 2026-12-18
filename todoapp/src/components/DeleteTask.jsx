import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { AiTwotoneDelete } from 'react-icons/ai';
import { useDispatch } from 'react-redux';
import { delete_task } from '../JS/Actions';

const DeleteTask = ({task}) => {
    const dispatch = useDispatch()
      const [show, setShow] = useState(false);

      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
  return (
    <>
      <Button variant="outline-danger" onClick={handleShow}>
        <AiTwotoneDelete />
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Deleteing Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>Woohoo, you are about to delete the task!</Modal.Body>
        <Modal.Footer>
          <Button variant="outline-danger" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => dispatch(delete_task(task.id))}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DeleteTask
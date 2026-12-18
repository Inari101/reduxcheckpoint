import React from 'react'
import { Dropdown } from 'react-bootstrap';

const FilterTasks = ({ filter, setFilter }) => {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="outline-dark" id="dropdown-basic">
        {filter}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={() => setFilter("All")}>All</Dropdown.Item>
        <Dropdown.Item onClick={() => setFilter("Done")}>
          Done
        </Dropdown.Item>
        <Dropdown.Item onClick={() => setFilter("Undone")}>Undone</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default FilterTasks
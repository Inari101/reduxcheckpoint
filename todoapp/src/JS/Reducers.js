import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "./ActionTypes"


const initialState = {
  taskList: [
    {
      id: Math.floor(Math.random() * 10000),
      title: "8 AM",
      description: "Go to GYM",
      isDone: false,
    },
    {
      id: Math.floor(Math.random() * 10000),
      title: "10 AM",
      description: "Go to School",
      isDone: true,
    },
    {
      id: Math.floor(Math.random() * 10000),
      title: "Task 3",
      description: "Desc 3",
      isDone: false,
    },
  ],
};

export const todoReducer = (state=initialState, {type, payload}) => {
    switch (type) {
        case DONE_TASK:
            return {
                ...state, taskList: state.taskList.map(task => task.id === payload ? {...task, isDone: !task.isDone} : task)
            }
        case DELETE_TASK:
            return {
                ...state, taskList: state.taskList.filter(task=> task.id !==payload)
            }
        
        case ADD_TASK:
            return {...state, taskList: [payload, ...state.taskList]}

        case EDIT_TASK:
            return {
                ...state, taskList: state.taskList.map(task => task.id === payload.id ? {...task, title: payload.title, description: payload.description} : task)
            }
            
        default:
            return state
    }
}
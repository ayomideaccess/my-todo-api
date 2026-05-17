import express from 'express';
import { getAllToDos, createToDo, updateToDo, completeToDo, searchToDos, deleteToDo } from '../controller/controller.js';

const router = express.Router();

router.get('/getAllTodos', getAllToDos);
router.post('/createTodo', createToDo);
router.patch('/updateTodo/:id', updateToDo);
router.patch('/completeTodo/:id', completeToDo);
router.get('/searchTodo/:id', searchToDos);
router.delete('/deleteTodo/:id', deleteToDo);

export default router;
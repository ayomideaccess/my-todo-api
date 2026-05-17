import { ToDo } from '../model/model.js';

const getAllToDos = async (req, res) => {
    try {
        const todos = await ToDo.find();
        res.status(200).json({message: "To-do list fetched successfully", todos});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createToDo = async (req, res) => {
    try {
        const { title, details } = req.body;
        const newToDo = await ToDo.create({ title, details });
        res.status(201).json({message: "To-do created successfully", todo: newToDo});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateToDo = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, details, completed } = req.body;
        const updatedToDo = await ToDo.findByIdAndUpdate(id, { title, details, completed },
             { new: true });
        if (!updatedToDo) {
            return res.status(404).json({ message: 'ToDo not found' });
        }
        res.json(updatedToDo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const completeToDo = async (req, res) => { 
    try {
        const { id } = req.params;
        const updatedToDo = await ToDo.findById(id);
        if (!updatedToDo) {
            return res.status(404).json({ message: 'ToDo not found' });
        }
        updatedToDo.completed = !updatedToDo.completed;
        await updatedToDo.save();
        res.status(200).json(updatedToDo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const searchToDos = async (req, res) => {
    try {
        const { id } = req.params;
        const toDo = await ToDo.findById(id);
        if (!toDo) {
            return res.status(404).json({ message: 'ToDo not found' });
        }
        res.status(200).json(toDo);
    } catch (error){
        res.status(500).json({message:error.message});
    }
};
    

const deleteToDo = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedToDo = await ToDo.findByIdAndDelete(id);
        if (!deletedToDo) {
            return res.status(404).json({ message: 'ToDo not found' });
        }
        res.status(200).json({ message: 'ToDo deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getAllToDos, createToDo, updateToDo, completeToDo, searchToDos, deleteToDo };
import mongoose, { Schema } from 'mongoose';
import { time } from 'node:console';

const toDoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    details: {
        type: String,
        required: false
    },
    completed: {
        type: Boolean,
        default: false
    },
    time:{
        type: Date,
        default: Date.now
    }
}, 
{timestamps: true}
);

export const ToDo = mongoose.model('ToDo', toDoSchema);

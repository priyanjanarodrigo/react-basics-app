import React, { type JSX } from "react";

/**
 * ToDoProps interface defines the props that the ToDo component expects.
 *
 * @interface ToDoProps
 * @property {number} id - The unique identifier for the todo item.
 * @property {string} [name] - The name or description of the todo item.
 * @property {boolean} [isComplete] - Indicates whether the todo item is completed.
 */
interface ToDoProps {
    id: number;
    name?: string;
    isComplete?: boolean;
    onToggle: () => void;  // Callback function to handle the toggling of the todo item's completion status. This function is called when the toggle button is clicked.
    onDelete: () => void; // Callback function to handle the deletion of the todo item. This function is called when the delete button is clicked.
}

export const ToDoItem: React.FC<ToDoProps> = ({
    id,
    name = "Unknown ToDo Item",
    isComplete = false,
    onToggle,
    onDelete
}): JSX.Element => {
    return (
        <div style={{
            backgroundColor: isComplete ? "palegreen" : "crimson",
            color: "black", padding: "10px",
            borderRadius: "5px",
            border: "1px solid blue",
            margin: "5px 0"
        }}>
            <span style={{ textAlign: "left" }}>{id} | {name}</span>
            <span style={{ float: "right" }}>
                <button onClick={onToggle}>Toggle</button>
                <button onClick={onDelete}>Delete</button>
            </span>
        </div>
    );
}
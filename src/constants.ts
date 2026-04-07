import { StackElement, StackState } from "./types";

export const COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEEAD", 
  "#D4A5A5", "#9B59B6", "#3498DB", "#E67E22", "#2ECC71"
];

export const INITIAL_STACK_STATE: StackState = {
  elements: [],
  maxSize: 8,
  top: -1,
};

export const CHALLENGES = [
  {
    id: "reverse-string",
    title: "The Word Reverser",
    description: "Reverse the word 'STACK' using the stack operations. Push characters one by one, then Pop them all!",
    initialInput: "STACK",
    targetOutput: "KCATS",
    hint: "Push 'S', then 'T', 'A', 'C', 'K'. Then Pop them in order."
  },
  {
    id: "undo-redo",
    title: "Undo Simulator",
    description: "Simulate an 'Undo' operation. Push three actions: 'Type', 'Bold', 'Italic'. Then Pop the last one to 'Undo'.",
    initialInput: "Type,Bold,Italic",
    targetOutput: "Type,Bold",
    hint: "Push all three, then Pop once."
  }
];

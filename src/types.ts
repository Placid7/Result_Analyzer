export type StackElement = {
  id: string;
  value: string | number;
  color: string;
};

export type StackState = {
  elements: StackElement[];
  maxSize: number;
  top: number; // Index of the top element (-1 if empty)
};

export type GameChallenge = {
  id: string;
  title: string;
  description: string;
  initialInput: string;
  targetOutput: string;
  hint: string;
};

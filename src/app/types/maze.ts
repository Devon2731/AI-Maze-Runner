
export type CellType = "wall" | "path" | "start" | "goal";

export interface Position{
    row: number;
    col: number;
}

export interface MazeCell {
     row: number;
    col: number;
    type: CellType;
}

export type Direction = "up" | "down" | "left" | "right";

export interface Maze {
    grid: MazeCell [][];
    rows: number;
    cols: number; 
    start: Position;
    goal: Position
}
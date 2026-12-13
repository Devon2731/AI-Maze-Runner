import type { Maze, MazeCell, Position } from "../../types/maze";

const DIRECTIONS = [
    { row: -2, col: 0},
    { row: 2, col: 0},
    { row: 0, col: -2},
    { row: 0, col: 2},
]

export function generateMaze (rows: number, cols: number): Maze {
    if (rows < 3 || cols < 3 || rows % 2 === 0 || cols % 2=== 0) {
        throw new Error("Maze dimensions must be odd numbers greater than equal to 3.")
    }

    const grid: MazeCell[][] = Array.from({ length: rows }, (_, row)=>
        Array.from ({length: cols}, (_, col) => ({
            row,
            col,
            type: "wall",
        })) 
    );

    const stack: Position[] = [];
    const start: Position = { row: 1, col: 1};

    grid[start.row][start.col].type = "path";
    stack.push(start);

    while (stack.length > 0){
        const current = stack[stack.length - 1];

        const neighbors = DIRECTIONS
            .map((direction) => ({
                row: current.row + direction.row,
                col: current.col + direction.col,
            }))
            .filter(
                (neighbor) =>
                    neighbor.row > 0 &&
                    neighbor.row < rows - 1 &&
                    neighbor.col > 0 &&
                    neighbor.col < cols -1 &&
                    grid[ neighbor.row][ neighbor.col].type === "wall"
            );

            if (neighbors.length === 0) {
                stack.pop();
                continue;
            }

            const next = neighbors[Math.floor(Math.floor (Math.random() * neighbors.length))];

            const middleRow = (current.row + next.row) / 2;
            const middleCol = (current.col + next.col) / 2;

            grid[middleRow][middleCol].type = "path";
            grid[next.row][next.col].type = "path";

            stack.push(next);
    }

    const goal: Position = {
        row: rows - 2,
        col: cols - 2,
    };

    grid[start.row][start.col].type = "start";
    grid[goal.row][goal.col].type = "goal";

    return {
        grid,
        rows,
        cols,
        start,
        goal,
    };
}
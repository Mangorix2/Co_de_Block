import { useEffect, useRef, useState } from "react";
import "./GameGrid.css";

export default function GameGrid({ currentLevel }) {
    const [grid, setGrid] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setContainerSize((currentSize) => (
                currentSize.width === width && currentSize.height === height
                    ? currentSize
                    : { width, height }
            ));
        });

        observer.observe(container);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadGrid() {
            setGrid(null);
            setLoading(true);
            setError("");

            try {
                const response = await fetch(`/getGrid?currentLevel=${currentLevel}`, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(`Grid konnte nicht geladen werden (HTTP ${response.status}).`);
                }

                const result = await response.json();
                const levelGrid = Array.isArray(result) ? result[0] : null;
                const goal = levelGrid && /^(\d+)x(\d+)$/.exec(levelGrid.goal);

                if (
                    !levelGrid ||
                    !Number.isInteger(levelGrid.height) ||
                    levelGrid.height < 1 ||
                    !Number.isInteger(levelGrid.width) ||
                    levelGrid.width < 1 ||
                    !goal ||
                    Number(goal[1]) > levelGrid.height ||
                    Number(goal[2]) > levelGrid.width
                ) {
                    throw new Error("Das Spielfeld vom Backend ist ungültig.");
                }

                setGrid({
                    ...levelGrid,
                    goalRow: Number(goal[1]) - 1,
                    goalColumn: Number(goal[2]) - 1
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadGrid();
        return () => controller.abort();
    }, [currentLevel]);

    const cellSize = grid && containerSize.width > 0 && containerSize.height > 0
        ? Math.min(
            containerSize.width / grid.width,
            containerSize.height / grid.height,
            500 / grid.width,
            500 / grid.height
        )
        : 0;

    return (
        <div className="game-grid-container" ref={containerRef}>
            {loading && <p>Loading level...</p>}
            {error && <p role="alert">{error}</p>}
            {grid && (
                <div
                    className="game-grid"
                    role="grid"
                    aria-label={`Level ${currentLevel} grid`}
                    aria-rowcount={grid.height}
                    aria-colcount={grid.width}
                    style={{
                        height: cellSize * grid.height,
                        width: cellSize * grid.width
                    }}
                >
                    {Array.from({ length: grid.height }, (_, row) => (
                        <div
                            className="game-grid-row"
                            role="row"
                            key={row}
                            style={{ gridTemplateColumns: `repeat(${grid.width}, minmax(0, 1fr))` }}
                        >
                            {Array.from({ length: grid.width }, (_, column) => {
                                const isStart = row === 0 && column === 0;
                                const isGoal = row === grid.goalRow && column === grid.goalColumn;
                                const marker = isStart && isGoal
                                    ? "S/Z"
                                    : isStart ? "S" : isGoal ? "Z" : null;

                                return (
                                    <div
                                        className={[
                                            "game-grid-cell",
                                            isStart && "game-grid-cell--start",
                                            isGoal && "game-grid-cell--goal"
                                        ].filter(Boolean).join(" ")}
                                        role="gridcell"
                                        aria-label={
                                            isStart && isGoal
                                                ? "Start and goal"
                                                : isStart ? "Start" : isGoal ? "Goal" : `Row ${row + 1}, column ${column + 1}`
                                        }
                                        key={column}
                                    >
                                        {marker}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

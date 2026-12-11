import ForwardBlock from "../components/blocks/ForwardBlock.jsx";
import GameGrid from "../components/GameGrid.jsx";
import "./Gamepage.css";

export default function Gamepage({ currentLevel }) {
    return (
        <div className="row g-0 game-workspace">
            <div className="col-7 bg-success"></div>
            <div className="col-5 bg-danger d-flex flex-column game-side-panel">
                <div className="bg-warning game-grid-panel">
                    <GameGrid currentLevel={currentLevel} />
                </div>
                <div className="bg-info game-block-panel">
                    <ForwardBlock />
                </div>
            </div>
        </div>
    );
}

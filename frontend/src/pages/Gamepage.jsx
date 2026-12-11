import ForwardBlock from "../components/blocks/ForwardBlock.jsx";
export default function Gamepage() {
    return (
        <div className="row g-0 game-workspace">
            <div className="col-7 bg-success"></div>
            <div className="col-5 bg-danger d-flex flex-column">
                <div className="flex-fill bg-warning">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60"
                         xmlns:c2pa="http://c2pa.org/manifest">
                        <rect width="60" height="60" fill="#ff0000"/>
                        <circle cx="18" cy="21" r="6" fill="#48b0e0" stroke="#082a40" stroke-width="4"/>
                        <circle cx="42" cy="21" r="6" fill="#48b0e0" stroke="#082a40" stroke-width="4"/>
                        <path d="M15 38 H45 V40 C45 48 39 53 30 53 C21 53 15 48 15 40 Z"
                              fill="#48b0e0"
                              stroke="#082a40"
                              strokeWidth="4"
                              strokeLinejoin="miter"/>
                        <metadata>

                        </metadata>
                    </svg>
                </div>
                <div className="flex-fill bg-info">
                    <ForwardBlock/>
                </div>
            </div>
        </div>
    )
}
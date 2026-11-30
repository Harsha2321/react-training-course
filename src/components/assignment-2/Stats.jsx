import clockIcon from "../../assets/clock.jpg";
import correctIcon from "../../assets/correct.png";
import menuIcon from "../../assets/menu.jpg";

function Stats({ tasks }) {
    const pendingCount = tasks.filter(task => !task.completed).length;
    const completedCount = tasks.filter(task => task.completed).length;
    const totalCount = tasks.length;

    return (
        <div className="stats-container">
            <div className="stats-header">
                <img src={clockIcon} alt="" className="stats-icon" />
                <div className="stats-copy">
                    <p className="stats-count">{pendingCount}</p>
                    <p className="stats-label">Pending</p>
                </div>
            </div>
            <div className="stats-header">
                <img src={correctIcon} alt="" className="stats-icon" />
                <div className="stats-copy">
                    <p className="stats-count">{completedCount}</p>
                    <p className="stats-label">Completed</p>
                </div>
            </div>
            <div className="stats-header">
                <img src={menuIcon} alt="" className="stats-icon" />
                <div className="stats-copy">
                    <p className="stats-count">{totalCount}</p>
                    <p className="stats-label">Total</p>
                </div>
            </div>
        </div>
    )
}

export default Stats;

import '../styles/education.css';

function School({ school, setSchool, removeSchool }) {

    function handleChange(e) {
        const { id, value } = e.target;
        setSchool({ [id]: value });
    }

    function saveSchool() {
        setSchool({ saved: true, showForm: false })
    }

    function cancelSchool() {
        removeSchool();
    }

    return (
        <div className="schoolNames">
            {school.saved && (
                <div className="school-summary" onClick={() => setSchool({showForm: !school.showForm})}>
                    <strong>{school.schoolName || "(Click to add university)"}</strong>
                </div>
            )}

            {school.showForm && (
                <div className="school">
                    <label htmlFor="schoolName">College: </label>
                    <input type="text" id="schoolName" value={school.schoolName} onChange={handleChange} required/>

                    <label htmlFor="major">Major: </label>
                    <input type="text" id="major" value={school.major} onChange={handleChange} />

                    <label htmlFor="minor">Minor: </label>
                    <input type="text" id="minor" value={school.minor} onChange={handleChange} />

                    <label htmlFor="degree">Degree: </label>
                    <input type="text" id="degree" value={school.degree} onChange={handleChange} />

                    <label htmlFor="startYear">Started: </label>
                    <input type="text" id="startYear" value={school.startYear} onChange={handleChange} />
                                        
                    <label htmlFor="endYear">Graduated: </label>
                    <input type="text" id="endYear" value={school.endYear} onChange={handleChange} />

                    <button className="cancelBtn" onClick={cancelSchool}>Cancel</button>
                    <button className="saveBtn" onClick={saveSchool}>Save</button>

                </div>
            )}
        </div>
    );
}

export default School;


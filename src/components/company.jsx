
import '../styles/experience.css';

function Company({ company, setCompany }) {

    function handleChange(e) {
        const { id, value } = e.target;
        setCompany({ [id]: value });
    }

    function saveCompany() {
        setCompany({ saved: true, showForm: false })
    }

    function cancelCompany() {
        setCompany({ compName: "", position: "", resps: "",
                        startYear: "", endYear: "",
                        saved: false, showForm: false})
    }

    return (
        <div className="experienceNames">
            {company.saved && (
                <div className="company-summary" onClick={() => setCompany({showForm: !company.showForm})}>
                    <strong>{company.compName || "(Click to add experience"}</strong>
                </div>
            )}

            {company.showForm && (
                <div className="experience">
                    <label htmlFor="compName">Company: </label>
                    <input type="text" id="compName" value={company.compName} onChange={handleChange} required/>

                    <label htmlFor="position">Position: </label>
                    <input type="text" id="position" value={company.position} onChange={handleChange} />

                    <label htmlFor="resps">Responsibilities: </label>
                    <textarea id="resps" value={company.resps} onChange={handleChange} rows="4"/>

                    <label htmlFor="startYear">Start Year: </label>
                    <input type="text" id="startYear"  
                        value={company.startYear} onChange={handleChange}/>
                    
                    <label htmlFor="endYear">To: </label>
                    <input type="text" id="endYear" 
                        value={company.endYear} onChange={handleChange}/>
                    
                    <button className="cancelBtn" onClick={cancelCompany}>Cancel</button>
                    <button className="saveBtn" onClick={saveCompany}>Save</button>
                </div>
            )}
        </div>
    );
}

export default Company;

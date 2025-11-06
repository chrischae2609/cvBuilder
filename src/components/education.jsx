import { useState } from 'react';
import School from "./school.jsx";
import '../styles/education.css';



function EducationSection({schools, setSchools}) {
    const [showSchools, setShowSchools] = useState(false);

    function addSchool() {
        setSchools(prev => [
            ...prev,
            {id: Date.now(), schoolName: "", major: "", minor: "", degree: "",
                startYear: "", endYear: "", 
                saved: false, showForm: true}
        ]);
    }

    function updateSchool(id, updatedData) {
        setSchools(prev => 
            prev.map(s => (s.id === id ? { ...s, ...updatedData } : s))
        );
    }

    function removeSchool(id) {
        setSchools(prev => prev.filter(s => s.id !== id));
    }
    

    return (
        <div className="educationSection">
            <div className="educationHeader" onClick={() => setShowSchools(prev => !prev)}>
                <h2 style={{cursor: "pointer"}}>Education</h2>
            </div>

            {showSchools && (
                <>
                    <button class="addSchoolBtn" onClick={addSchool}>Add School</button>
                    <div className="schoolNames">
                        {schools.map(school => (
                            <School className="schoolName" key={school.id}
                                school={school} setSchool={updated => updateSchool(school.id, updated)}
                                removeSchool={() => removeSchool(school.id)}/>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default EducationSection;
import { useState } from 'react';
import Company from "./company.jsx";
import '../styles/experience.css';


function ExperienceSection({companies, setCompanies}) {
    const [showCompanies, setShowCompanies] = useState(false);

    function addCompany() {
        setCompanies(prev => [
            ...prev,
            {id: Date.now(), compName: "", position: "", resps: "", 
                startYear: "", endYear: "", saved: false, showForm: true}
        ]);
    }

    function updateCompany(id, updatedData) {
        setCompanies(prev => 
            prev.map(c => (c.id === id ? {...c, ...updatedData} : c)));
    }

    return (
        <div className="experienceSection">
            <div onClick={() => setShowCompanies(prev => !prev)} className="experienceHeader">
                <h2 style={{cursor: "pointer"}}>Experience</h2>
            </div>

            {showCompanies && (
                <>
                    <button className="addCompBtn" onClick={addCompany}>Add Company</button>
                    <div className="companyNames">
                        {companies.map(company => (
                            <Company key={company.id}
                                company={company} setCompany={updated => updateCompany(company.id, updated)} />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default ExperienceSection;
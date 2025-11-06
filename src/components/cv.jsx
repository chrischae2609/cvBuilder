import '../styles/cv.css';
import Icon from '@mdi/react';
import { mdiEmailOutline } from '@mdi/js';
import { mdiPhone } from '@mdi/js';

function CV({ me, schools, companies }) {
    return (
        <>
            <h2 className="title">CV Preview</h2>
            <div className="cv">
                <div className="myInfoCV">
                    <div className="myName">{me.firstName !== "" && me.lastName !== "" && (<h2>{me.firstName} {me.lastName}</h2>)}</div>
                    <div className="email-num">
                        {me.email !== "" && (<p><Icon path={mdiEmailOutline} size={1} />{me.email}</p>)}
                        {me.phoneNum !== "" && (<p><Icon path={mdiPhone} size={1} />{me.phoneNum}</p>)}
                    </div>
                </div>

                <div className="educationCV">
                    <h3>Education:</h3>
                    {schools.length > 0 &&
                        schools.map((s, index) => (
                            <div key={index} className="school-entry">
                                <div>
                                    {s.schoolName && <p>School: {s.schoolName}</p>}
                                    {s.degree && <p>Degree: {s.degree}</p>}
                                    <div className="major-minor">
                                        {s.major && <p>Major: {s.major}</p>}
                                        {s.minor && <p>Minor: {s.minor}</p>}
                                    </div>
                                </div>
                                <div>
                                    {(s.startYear && s.endYear) &&<p>{s.startYear} - {s.endYear}</p>}
                                </div>
                            </div>
                        ))
                    }
                </div>

                <div className="experienceCV">
                    <h3>Experience:</h3>
                    {companies.length > 0 &&
                        companies.map((c, index) => (
                            <div key={index} className="company-entry">
                                <div>
                                    {c.compName && <p>Company: {c.compName}</p>}
                                    {c.position && <p>Position: {c.position}</p>}
                                    {c.resps && (
                                        <ul>
                                            {c.resps.split(/\n+/)
                                            .filter(line => line.trim() !== "")
                                            .map((line, i) => <li key={i}>{line}</li>)}
                                        </ul>
                                    )}
                                </div>
                                <div>
                                    {(c.startYear && c.endYear) && <p>{c.startYear}-{c.endYear}</p>}
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default CV;

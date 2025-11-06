import { useState } from 'react'
import MyInfo from "./components/myInfo.jsx";
import EducationSection from './components/education.jsx';
import ExperienceSection from './components/experience.jsx';
import CV from "./components/cv.jsx";
import './App.css'

function App() {
  const [me, setMe] = useState({
    firstName: "", lastName: "",
    email: "", phoneNum: ""
  });

  const [schools, setSchools] = useState([]);

  const [companies, setCompanies] = useState([]);


  return (
    <div className="app">
      <div className="appLeft">
        <h1>Input Info</h1>
        <MyInfo me={me} setMe={setMe}/>
        <EducationSection schools={schools} setSchools={setSchools}/>
        <ExperienceSection companies={companies} setCompanies={setCompanies}/>
      </div>
      <div className="appRight">
        <CV me={me} schools={schools} companies={companies}/>
      </div>
    </div>
  );
}

export default App;

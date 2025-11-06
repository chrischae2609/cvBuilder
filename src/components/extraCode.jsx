// function handleChange(e) {
//     const { id, value } = e.target;
//     const numValue = Number(value);
//     const minYear = 1950;
//     const maxYear = currYear;

//     setSchool(prev => ({ ...prev, [id]: value}));
    
//     let errorMsg = "";
//     if (value && value.length >= 4 || value.length < 4) {
//         if (numValue < minYear || numValue > maxYear) {
//             errorMsg = "Year must be between min and max year"
//         } else if (id === "startYear" && school.endYear && numValue > Number(school.endYear)) {
//             errorMsg = "Start Year can't be after end year"
//         } else if (id === "endYear" && school.startYear && numValue < Number(school.startYear)) {
//             errorMsg = "End year can't be before start year";
//         }
//     }
//     setErrors(prev => ({ ...prev, [id]: errorMsg}))
// }


// function addMore() {
//     setFormData({
//         schoolName: "", major: "", minor: "",
//         startYear: "", endYear: ""
//     });
//     setCurrent(false);
//     setShowForm(true);
//     setSaved(false);
// }


// function isCurrent(e) {
//     const checked = e.target.checked;
//     setCurrent(checked);

//     if (checked) {
//         setSchool(prev => ({...prev, endYear: "Currently Enrolled"}));
//     }
// }



// {!current && (
//     <>
//         <label htmlFor="endYear">Graduated: </label>
//         <input type="number" id="endYear"  
//         className={errors.endYear ? "error" : ""} 
//         min="1900" max={new Date().getFullYear()}
//         value={school.endYear} onChange={handleChange} />
//     </>
// )}

{/* <label htmlFor="current">Currently Enrolled</label>
<input type="checkbox" id="current" checked={current}  onChange={isCurrent}/> */}

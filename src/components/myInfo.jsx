import { useState } from 'react';
import '../styles/myInfo.css';

function MyInfo({ me, setMe }) {
    const [showForm, setShowForm] = useState(false);

    function handleChange(e) {
        const { id, value } = e.target;

        if (id === "name") {
            const [firstName, lastName] = value.split(" ");
            setMe(prev => ({ ...prev, firstName, lastName }));
        } else {
            setMe(prev => ({ ...prev, [id]: value}));
        }
    }

    return (
        <div className="myInfoSection">
            <div className="myInfoHeader" onClick={() => setShowForm(prev => !prev)}>
                <h2 style={{cursor: "pointer"}}>Personal Details</h2>
            </div>

            {showForm && (
                <div className="myInfo" >
                    <label htmlFor="name">Full Name: </label>
                    <input type="text" id="name" value={me.name} onChange={handleChange}/>

                    <label htmlFor="email">Email: </label>
                    <input type="text" id="email" value={me.email} onChange={handleChange}/>

                    <label htmlFor="phoneNum">Phone Number: </label>
                    <input type="num" id="phoneNum" value={me.phoneNum} onChange={handleChange}/>

                    {/* <button onClick={saveInfo}>Save</button> */}
                </div>
            )}
        </div>
    );
}


export default MyInfo;

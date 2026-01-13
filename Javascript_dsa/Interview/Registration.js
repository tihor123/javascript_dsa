import {useState} from 'react';
const Registration = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmP, SetConfirm] = useState("")
    const [err, setErr] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();
        if(!name || !email || !password || !confirmP){
            setErr("Please fill all the required fields")
            return;
        }
        if(password !== confirmP){
            setErr("Password and confirmpassword must be same");
            return;
        }
        //call the api
        // navigate to login page

    }
    return(
        <form onSubmit={handleSubmit}> 
            <label>Name</label>
            <input type="text" placeholder="name" value={name} onChange={(e)=>setName(email.target.value)}/>
            <label>Email</label>
            <input type="text" placeholder="email" value={email} onChange={(e)=>setName(email.target.value)}/>
            <label>Password</label>
            <input type="password" placeholder="password" value={password} onChange={(e)=>setName(email.target.value)}/>
            <label>Confirm Password.</label>
            <input type="text" placeholder="confirm password" value={confirmP}  onChange={(e)=>setName(email.target.value)}/>
            <button type='submit'>Submit</button>
        </form>
    )
}

export default Registration;
import {useRef,useState,useEffect} from "react";
import emailjs from "@emailjs/browser";

function DoubtApp()
{
	const rName=useRef();
	const rPhone=useRef();
	const rDoubt=useRef();

	const [name,setName]=useState("");
	const [phone,setPhone]=useState("");
	const [Doubt,setDoubt]=useState("");
	const [loading, setLoading] = useState(false);
	const [msg,setMsg]=useState("");

	useEffect(() => {
    		if (name !== "" || Doubt !== "") {
        		localStorage.setItem("name", name);
        		localStorage.setItem("doubt", Doubt);
    		}
	},[name,Doubt]);

	useEffect(() => {
    		const savedName = localStorage.getItem("name");
    		const savedDoubt = localStorage.getItem("doubt");

    		if (savedName) {
        		setName(savedName);
    		}

    		if (savedDoubt) {
        		setDoubt(savedDoubt);
    		}
	}, []);
	
	const hName =(event)=>{setName(event.target.value);}
	const hPhone =(event)=>{setPhone(event.target.value);}
	const hDoubt =(event)=>{setDoubt(event.target.value);}

	const se=(event)=>{
		event.preventDefault();

		if(name.trim()==="")
		{
			alert("Please Enter Name");
			setMsg("");
			rName.current.focus();
			return;
		}

		if(!name.match("^[A-Za-z ]+$"))
		{
    			alert("Name should contain only letters");
			setName("");
    			setMsg("");
    			rName.current.focus();
    			return;
		}

		if(phone.trim()==="")
		{
			alert("Please Enter PhoneNo.");
			setMsg("");
			rPhone.current.focus();
			return;
		}
	
		if(!phone.match("^[0-9]{10}$"))
		{
    			alert("Phone Number should contain exactly 10 digits");
			setPhone("");
    			setMsg("");
    			rPhone.current.focus();
    			return;
		}

		if(Doubt.trim()==="")
		{
			alert("Please Enter Doubt");
			setMsg("");
			rDoubt.current.focus();
			return;
		}

		let data={name,phone,Doubt};
		setLoading(true);
		emailjs.send("service_f1blb69","template_vrdwdns",data,"HMtMdmB60Tri5g78t")
		.then(res=>{
			setLoading(false);

			localStorage.removeItem("name");
   			localStorage.removeItem("doubt");

			setMsg("✅ Thank you! Your doubt has been submitted successfully");
			setTimeout(() => {
    				setMsg("");
			}, 5000);
			setName("");
			setPhone("");
			setDoubt("");
			rName.current.focus();

		})
		.catch(err=>{
			setLoading(false);
			setMsg("issue: "+err);
		})
	}

	return(
	<>
		<div className="doubt-card">
		<h1>Smart Doubt App</h1>
		<form onSubmit={se}>
			<input type="text"	placeholder="Enter Name"
			ref={rName}	onChange={hName}	value={name}/>
			<br/><br/>

			<input type="number"	placeholder="Enter PhoneNo."
			ref={rPhone}	onChange={hPhone}  min="0"    value={phone}/>
			<br/><br/>

			<textarea	placeholder="Enter Doubt"  rows={3}  cols={30}
			ref={rDoubt}	onChange={hDoubt}	value={Doubt}>
			</textarea>
			<br/><br/>

			<input type="submit"
				value={loading ? "Sending..." : "Submit"} 						className="btn"
				disabled={loading} />
		</form>
		</div>
			<h2>{msg}</h2>
	</>
	);
}
export default DoubtApp;
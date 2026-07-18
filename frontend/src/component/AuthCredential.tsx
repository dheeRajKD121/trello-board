import CustomButton from "./CustomButton";
import Input from "./Input";



export default function AuthCredential(){


    function handleClick(){
        console.log('Login clicked!')
    }
    return(
        <div className='auth_credential_container'>
            <Input type="text" placeholder='User email' label="Email" />
            <Input type="password" placeholder='Password' label="Password" />
            <CustomButton onClick={handleClick}>login</CustomButton>
        </div>
    )
}
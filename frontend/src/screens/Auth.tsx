import AuthBanner from "../component/AuthBanner";
import AuthCredential from "../component/AuthCredential";

export default function Auth(){
    return(
        <div className="auth_container">
            <div className="left_auth_container">
                <AuthBanner/>
            </div>
            <div className="right_auth_container">
                <AuthCredential/>
            </div>
        </div>
    )
}


interface Props{
    children: string;
    onClick: ()=>void;
}
const CustomButton =(props:Props)=>{
    return(
        <>
        <button className='custom_button' onClick={props.onClick}>{props.children}</button>
        </>
    )
}

export default CustomButton;
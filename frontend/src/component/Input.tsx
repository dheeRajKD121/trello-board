
interface Props{
    type: string,
    placeholder:string,
    label: string
}

export default function Input (props: Props){
    const {type,placeholder,label} =props

    return(
        <>
        <p className='input_label'>{label}</p>
        <input className='custom_input' type={type} placeholder={placeholder}/>
        </>
    )
}
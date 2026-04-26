interface ButtonProps{
    variant: "primary" | "secondary",
    size : "sm" | "lg",
    text : String,
    startIcon? : React.ReactElement,
    endIcon? : React.ReactElement,
    onClick? : ()=> void
}

const variantStyle = {
    "primary" : "bg-black text-white hover:bg-gray-200 hover:text-black font-mono font-semibold",
    "secondary" : "bg-gray-200 text-black hover:bg-black hover:text-white font-mono font-semibold"
}

const variantSize = {
    "sm" : "px-3 py-2",
    "lg" : "px-5 py-2",

}

const defaultStyle = "flex gap-2 rounded-lg text-lg items-center justify-center text-xl"

export default function ButtonUI(props : ButtonProps){
    return (
        <div>
            <button onClick={props.onClick} className={`${variantSize[props.size]} ${variantStyle[props.variant]} ${defaultStyle}`}>
                {props.startIcon ? props.startIcon : null}
                {props.text}
                {props.endIcon}

            </button>
        </div>
    )
}


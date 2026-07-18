import { useDroppable } from "@dnd-kit/react"
import type { ReactNode } from "react"

type Props={
    children: ReactNode
    id:string | number
}
export default function BoardSection(props:Props){
    const {id}= props
    const { ref, isDropTarget } = useDroppable({ id });

    return (
        <div ref={ref}  className={`board_section ${isDropTarget ? "droppable active" :"droppable"} `}>{props.children}</div>
    )
}
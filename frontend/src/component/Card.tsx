import { useDraggable } from "@dnd-kit/react";

interface cardItem {
  title: string;
  description: string;
  id:string | number;
}
interface Props {
  item: cardItem;
}
export default function Card(props: Props) {
  const { item } = props;
  const id = item?.id
  const {ref} =useDraggable({id})
  return (
    <div  ref={ref} className="card_container">
      <div className="card_title">{item.title}</div>
      <div style={{ width: "100%", border: "1px solid grey" }}></div>
      <div className="card_description">{item.description}</div>
    </div>
  );
}

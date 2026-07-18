import { useState } from "react";
import Appbar from "../component/Appbar";
import BoardSection from "../component/BoardSection";
import Card from "../component/Card";
import { DragDropProvider } from "@dnd-kit/react";

type ColumnType = "pending" | "ongoing" | "done";
export default function Board() {
  const [column, setColumn] = useState({
    pending: [
      {
        id: 1,
        title: "Move Trell form Node to Bun",
        description:
          "This is my first trello task that we have to complete as soon as possible",
      },
    ],
    ongoing: [
      {
        id: 2,
        title: "Move Trell form Node to Bun",
        description:
          "This is my first trello task that we have to complete as soon as possible",
      },
    ],
    done: [
      {
        id: 3,
        title: "Move Trell form Node to Bun",
        description:
          "This is my first trello task that we have to complete as soon as possible",
      },
      {
        id: 4,
        title: "Move Trell form Node to Bun",
        description:
          "This is my first trello task that we have to complete as soon as possible",
      },
    ],
  });

  const findSourceColumn = (cardId: number): ColumnType => {
    if (column.pending.some((card) => card.id === cardId)) {
      return "pending";
    }
    if (column.ongoing.some((card) => card.id === cardId)) {
      return "ongoing";
    }
    return "done";
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleDragEnd(e:any) {
    console.log(e);
    console.log(e.operation);
    console.log(e.operation.source);
    console.log(e.operation.target);

    const cardId = e.operation.source.id;
    const targetColumn = e.operation.target.id as ColumnType;
    const sourceColumn = findSourceColumn(cardId);
    if (sourceColumn === targetColumn) {
      return;
    }

    const draggedCard = column[sourceColumn].find((card) => card.id === cardId);

    setColumn((prev) => ({
      ...prev,
      [sourceColumn]: prev[sourceColumn].filter((card) => card.id !== cardId),
      [targetColumn]: [...prev[targetColumn], draggedCard],
    }));
  }

  return (
    <div>
      <Appbar />
      <DragDropProvider onDragEnd={(e) => handleDragEnd(e)}>
        <div className="board_section_container">
          <BoardSection id="pending">
            {column.pending.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </BoardSection>
          <BoardSection id="ongoing">
            {column.ongoing.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </BoardSection>
          <BoardSection id="done">
            {column.done.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </BoardSection>
        </div>
      </DragDropProvider>
    </div>
  );
}

import {type Plant } from "../types";
type Props = {
  plants: Plant[];
  selectedId: number;
  onSelect: (id: number) => void;
};

function PlantList({ plants, selectedId, onSelect }: Props) {
  return (
    <ul className="list-group">
      {plants.map(p => (
        <li
          key={p.id}
          className={`list-group-item ${p.id === selectedId ? "active" : ""}`}
          onClick={() => onSelect(p.id)}
          style={{ cursor: "pointer" }}
        >
          <strong>{p.name}</strong><br/>
          <small>{p.scientific}</small><br/>
          <span className="badge bg-success">{p.difficulty}</span>{" "}
          <span className="badge bg-secondary">{p.rarity}</span>
        </li>
      ))}
    </ul>
  );
}

export default PlantList;

import type { Plant } from "../types";
type Props = {
  plant: Plant | null;
};

function PlantCard({ plant }: Props) {
  if (!plant) return <p>Select a plant</p>;

  return (
    <div className="card">
      <div className="card-body">
        <h4>{plant.name}</h4>
        <small>{plant.scientific}</small>
        <p>{plant.description}</p>

        <span className="badge bg-success">{plant.difficulty}</span>{" "}
        <span className="badge bg-warning">{plant.rarity}</span>

        <p>Light: 🌑 🌤 ☀</p>
        <p>Water: 💧 💧💧 💧💧💧</p>

        <button className="btn btn-primary me-2" disabled>View</button>
        <button className="btn btn-success" disabled>Buy</button>
      </div>
    </div>
  );
}

export default PlantCard;

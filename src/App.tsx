import { useState } from "react";
import { type Plant } from "./types";
import PlantList from "./components/PlantList";
import PlantCard from "./components/PlantCard";
import PlantForm from "./components/PlantForm";

type Props = {
  plants: Plant[];
};

function App({ plants }: Props) {
  const [selectedId, setSelectedId] = useState(plants[0].id);

  const selectedPlant =
    plants.find(p => p.id === selectedId) || null;

  return (
    <div className="container mt-4">
      <input className="form-control mb-3" placeholder="Search..." />

      <div className="row">
        <div className="col-md-4">
          <PlantList
            plants={plants}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        <div className="col-md-8">
          <PlantForm />
          <hr/>
          <PlantCard plant={selectedPlant}/>
        </div>
      </div>
    </div>
  );
}

export default App;


function PlantForm() {
  return (
    <form>
      <input className="form-control mb-2" disabled placeholder="Plant Name"/>
      <input className="form-control mb-2" disabled placeholder="Scientific Name"/>

      <select className="form-select mb-2" disabled>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      <textarea className="form-control mb-2" disabled></textarea>

      <button className="btn btn-primary me-2" disabled>Add Plant</button>
      <button className="btn btn-secondary" disabled>Clear</button>
    </form>
  );
}

export default PlantForm;

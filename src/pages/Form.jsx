import { useState } from "react";

export default function Form({ onSubmit }) {
  const [form, setForm] = useState({});
  const [photo, setPhoto] = useState(null);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handlePhoto(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  return (
    <div className="form">
      <h2>Enter Your Stats</h2>

      <input name="km" placeholder="Total Kilometers" onChange={update} />
      <input name="trips" placeholder="Trips" onChange={update} />
      <input name="speed" placeholder="Top Speed (KMPH)" onChange={update} />
      <input name="accidents" placeholder="Accidents" onChange={update} />
      <input name="challans" placeholder="Challans" onChange={update} />
      <input name="longest" placeholder="Longest 1 day ride (KM)" onChange={update} />
      <input name="money" placeholder="Money spent on bike & gears" onChange={update} />
      <input name="altitude" placeholder="Highest altitude reached (FT)" onChange={update} />
      <input name="since" placeholder="Riding since" onChange={update} />
      <input name="handle" placeholder="Instagram handle" onChange={update} />

      <label>
        Upload a memorable photo
        <input type="file" accept="image/*" onChange={handlePhoto} />
      </label>

      <button onClick={() => onSubmit({ ...form, photo })}>
        Generate Preview →
      </button>
    </div>
  );
}

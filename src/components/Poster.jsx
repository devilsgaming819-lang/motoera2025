import "../style/Poster.css";

export default function Poster({ data }) {
  const personality = data.personality || {
    title: "PEACEFUL EXPLORER",
    caption: "Rides for the views, not the rush",
  };

  return (
    <div className="poster" id="poster">
      {/* HEADER */}
      <h1>
        MOTO RECAP <span>2025</span>
      </h1>

      {/* STATS GRID */}
      <div className="poster-grid">
        <Stat label="Total Kilometers" value={data.km} />
        <Stat label="Trips" value={data.trips} />
        <Stat label="Top Speed" value={data.speed} />
        <Stat label="Accidents" value={data.accidents} />
        <Stat label="Money Spent" value={data.money} />
        <Stat label="Longest Ride" value={data.longest} />
        <Stat label="Challans" value={data.challans} />
        <Stat label="Highest Altitude" value={data.altitude} />
      </div>

      {/* BOTTOM SECTION */}
      <div className="poster-bottom">
        {/* PHOTO */}
        <div className="photo">
          {data.photo && <img src={data.photo} alt="ride" />}
          {data.handle && <span>@{data.handle}</span>}
        </div>

        {/* PERSONALITY */}
        <div className="personality">
          <p>PERSONALITY</p>
          <h2>{personality.title}</h2>
          <span className="caption">{personality.caption}</span>
        </div>
      </div>

      {/* FOOTER */}
      <div className="poster-footer">
        {data.since && <span>RIDING SINCE {data.since}</span>}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <p>{label}</p>
      <h2>{value || 0}</h2>
    </div>
  );
}

export default function Landing({ onNext }) {
  return (
    <div className="landing">
      <h1>MOTO RECAP <span>2025</span></h1>
      <p>Turn your riding stats into a shareable recap image.</p>
      <button onClick={onNext}>Create Your Recap →</button>
    </div>
  );
}

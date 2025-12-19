import { useState } from "react";
import Landing from "./pages/Landing"
import Form from "./pages/Form";
import Preview from "./pages/Preview";

export default function App() {
  const [step, setStep] = useState("landing");
  const [data, setData] = useState({});

  return (
    <>
      {step === "landing" && <Landing onNext={() => setStep("form")} />}
      {step === "form" && (
        <Form
          onSubmit={(values) => {
            setData(values);
            setStep("preview");
          }}
        />
      )}
      {step === "preview" && <Preview data={data} />}
    </>
  );
}

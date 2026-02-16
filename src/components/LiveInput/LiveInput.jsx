import { useEffect, useState } from "react"


const LiveInput = () => {

    const [text, setText] = useState("");

    useEffect(() => {
    document.title = text ? `Du skrev: ${text}` : "Skriv noget!";
    console.log(`Du har skrevet ${text.length} tegn`);

    if (text.length > 10) {
      alert("Du skriver meget!");
    }
  }, [text]);

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <input 
        type="text"
        placeholder="Skriv noget her..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "0.5rem", width: "250px" }} />
        <p>Du skriver: {text || "..."}</p>
      </div>
    </>
  )
}

export default LiveInput

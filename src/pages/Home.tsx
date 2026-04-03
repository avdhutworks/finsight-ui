import { useState } from "react";
import Upload from "../components/Upload";
import Chat from "../components/Chat";
import Insights from "../components/Insights";

export default function Home() {
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="container">
      <div className="header">💰 SpendSense</div>

      <Upload onUploadSuccess={() => setUploaded(true)} />

      <div className="dashboard">
        <Chat />
        {uploaded && <Insights />}
      </div>

      {/* 🔥 Footer (ADD HERE) */}
      <footer className="footer">
        © SpendSense | Developed by Avdhut Parab
      </footer>
    </div>
  );
}
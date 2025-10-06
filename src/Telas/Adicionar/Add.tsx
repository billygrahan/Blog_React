import Navbar from "../../template/navbar/Navbar";
import "./Add.css";
import { useState } from "react";

function Add() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
    } else {
      setSelectedFile(null);
    }
  };

  const addimage = () => {
    const checkbox = document.getElementById("toggleImagem") as HTMLInputElement;

    const containerbuton = document.getElementById("fileInputContainer") as HTMLDivElement;
    const status = document.getElementById("fileStatus") as HTMLDivElement;

    containerbuton.style.display = checkbox.checked ? "block" : "none";
    status.style.display = checkbox.checked ? "block" : "none";
  };

  return (
    <div className="add-page">
      <Navbar />

      <div className="add-post-form">

        <h1>New Post</h1>

        <div className="title-input">
          <label htmlFor="titulo">Título:</label>
          <input id="titulo" name="titulo" required ></input>
        </div>

        <div className="message-input">
          <label htmlFor="mensagem">Mensagem:</label>
          <textarea id="mensagem" name="mensagem" required></textarea>
        </div>

        <label className="checkbox-label" >
          <input type="checkbox" id="toggleImagem" onChange={addimage} />
          Incluir Imagem
        </label>

        <div className="file-input-container" id="fileInputContainer">
          <input
            type="file"
            id="imagem"
            name="imagem"
            accept="image/*"
            className="file-input"
            onChange={handleFileChange}
          />
          <label htmlFor="imagem">📷 Escolher Imagem</label>
        </div>

        <div className={`file-status ${selectedFile ? "has-file" : ""}`} id="fileStatus">
          {selectedFile
            ? `✅ ${selectedFile}`
            : "💾 Nenhuma imagem selecionada"}
        </div>

        <button className="add-post-button" type="submit">
          Adicionar Post
        </button>
      </div>
    </div>
  );
}

export default Add;

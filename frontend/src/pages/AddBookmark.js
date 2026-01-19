import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddBookmark() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/bookmarks", {
      title,
      url,
      description,
      tags: tags.split(","),
    });

    navigate("/dashboard");
  };

  return (
    <div className="auth-box">
      <h2>Add Bookmark</h2>

      <form onSubmit={submit}>
        <input onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input onChange={(e) => setUrl(e.target.value)} placeholder="URL" />
        <textarea onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        <input onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma separated)" />

        <button>Add</button>
      </form>
    </div>
  );
}

export default AddBookmark;

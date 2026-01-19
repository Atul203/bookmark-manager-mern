import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditBookmark = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    const fetchBookmark = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/bookmarks", {
        headers: { Authorization: token },
      });

      const bookmark = res.data.find((b) => b._id === id);

      setTitle(bookmark.title);
      setUrl(bookmark.url);
      setDescription(bookmark.description);
      setTags(bookmark.tags.join(","));
    };

    fetchBookmark();
  }, [id]);

  const updateBookmark = async () => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/bookmarks/${id}`,
      {
        title,
        url,
        description,
        tags: tags.split(","),
      },
      {
        headers: { Authorization: token },
      }
    );

    navigate("/dashboard");
  };

  return (
    <div>
      <h2>Edit Bookmark</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <input value={url} onChange={(e) => setUrl(e.target.value)} />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input value={tags} onChange={(e) => setTags(e.target.value)} />

      <button onClick={updateBookmark}>Update</button>
    </div>
  );
};

export default EditBookmark;

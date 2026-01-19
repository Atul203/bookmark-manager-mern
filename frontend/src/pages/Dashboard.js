import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");

  const fetchBookmarks = async () => {
    const token = localStorage.getItem("token");

    let url = "http://localhost:5000/api/bookmarks";

    if (search) url += `?search=${search}`;
    if (tag) url += search ? `&tag=${tag}` : `?tag=${tag}`;

    const res = await axios.get(url, {
  headers: { Authorization: `Bearer ${token}` },
});


    setBookmarks(res.data);
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const deleteBookmark = async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(`http://localhost:5000/api/bookmarks/${id}`, {
      headers: { Authorization: token },
    });

    fetchBookmarks();
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        placeholder="Filter by Tag"
        value={tag}
        onChange={(e) => setTag(e.target.value)}
      />

      <button onClick={fetchBookmarks}>Apply</button>

      <br />
      <Link to="/add">Add Bookmark</Link>

      {bookmarks.map((b) => (
        <div key={b._id} style={{ border: "1px solid gray", margin: "10px" }}>
          <h3>{b.title}</h3>
          <p>{b.description}</p>
          <a href={b.url}>{b.url}</a>

          <p>Tags: {b.tags.join(", ")}</p>

          <Link to={`/edit/${b._id}`}>Edit</Link>

          <button onClick={() => deleteBookmark(b._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;

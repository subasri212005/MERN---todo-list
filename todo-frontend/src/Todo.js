import React, { useEffect, useState } from "react";

export default function Todo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const apiurl = "http://localhost:8000/todos";

  // GET TODOS
  useEffect(() => {
    fetch(apiurl)
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => setError(err.message));
  }, []);

  // ADD TODO
  const handleSubmit = () => {
    setError("");
    setMessage("");

    if (!title || !description) {
      setError("Please enter both title and description");
      return;
    }

    fetch(apiurl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos([...todos, data]);
        setMessage("Todo added successfully!");
        setTitle("");
        setDescription("");
        setTimeout(() => setMessage(""), 2000);
      })
      .catch((err) => setError(err.message));
  };

  // DELETE
  const handleDelete = (id) => {
    fetch(`${apiurl}/${id}`, { method: "DELETE" })
      .then(() => {
        setTodos(todos.filter((t) => t._id !== id));
      })
      .catch((err) => setError(err.message));
  };

  // START EDIT
  const startEdit = (item) => {
    setEditId(item._id);
    setEditTitle(item.title);
    setEditDescription(item.description);
  };

  // UPDATE
  const handleUpdate = () => {
    fetch(`${apiurl}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        description: editDescription,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTodos(todos.map((t) => (t._id === editId ? updated : t)));
        setEditId(null);
        setEditTitle("");
        setEditDescription("");
      });
  };

  return (
    <div className="container mt-3">

      {/* HEADER */}
      <div
        className="text-center text-white p-3 rounded mb-3"
        style={{
          background: "linear-gradient(135deg, #667eea, #764ba2)"
        }}
      >
        <h3 className="m-0">MERN Todo App</h3>
      </div>

      {/* MESSAGE */}
      {message && <div className="alert alert-success py-2">{message}</div>}
      {error && <div className="alert alert-danger py-2">{error}</div>}

      {/* INPUT SECTION */}
      <div className="row g-2 mb-4">

        <div className="col-12 col-md-4">
          <input
            className="form-control"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-5">
          <input
            className="form-control"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-3 d-grid">
          <button
            className="btn text-white"
            style={{
              background: "linear-gradient(135deg, #ff6a00, #ee0979)",
              border: "none"
            }}
            onClick={handleSubmit}
          >
            Add Todo
          </button>
        </div>

      </div>

      {/* TODO LIST */}
      <div className="row g-3">

        {todos.map((item) => (
          <div key={item._id} className="col-12">

            <div
              className="card p-3 shadow-sm border-0"
              style={{
                borderRadius: "12px",
                background: "#f8f9ff"
              }}
            >

              <div className="d-flex justify-content-between align-items-center">

                {/* LEFT SIDE */}
                <div className="flex-grow-1">

                  {editId === item._id ? (
                    <>
                      <input
                        className="form-control mb-2"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                      />

                      <input
                        className="form-control"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                      />
                    </>
                  ) : (
                    <>
                      <h5 className="mb-1 text-dark fw-bold">
                        {item.title}
                      </h5>

                      <p className="mb-0 text-secondary">
                        {item.description}
                      </p>
                    </>
                  )}

                </div>

                {/* RIGHT SIDE BUTTONS (ROW) */}
                <div className="d-flex gap-2 ms-3 align-items-center">

                  {editId === item._id ? (
                    <button
                      className="btn btn-sm text-white"
                      style={{
                        background: "#16a34a",
                        border: "none"
                      }}
                      onClick={handleUpdate}
                    >
                      Update
                    </button>
                  ) : (
                    <button
                      className="btn btn-sm text-white"
                      style={{
                        background: "#4f46e5",
                        border: "none"
                      }}
                      onClick={() => startEdit(item)}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    className="btn btn-sm text-white"
                    style={{
                      background: "#ef4444",
                      border: "none"
                    }}
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
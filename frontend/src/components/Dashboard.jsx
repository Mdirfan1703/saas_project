import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import Button from "./ui/Button";
import Input from "./ui/Input";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const { user, logout } = useAuth();

  const fetchNotes = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/notes`);
      setNotes(response.data);
    } catch (error) {
      console.error("Failed to fetch notes:", error);
    }
  };

  const createNote = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/notes`, {
        title,
        content,
      });

      setTitle("");
      setContent("");
      fetchNotes();
    } catch (error) {
      setError(error.response?.data?.error || "Failed to create note");
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  const upgradeSubscription = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/tenants/${user?.tenantId}/upgrade`
      );
      alert("Successfully upgraded to Pro!");
    } catch (error) {
      setError(error.response?.data?.error || "Failed to upgrade");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Notes Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-700">
            Welcome, {user?.email} ({user?.role})
          </span>
          <Button variant="destructive" onClick={logout}>
            Logout
          </Button>
        </div>
      </header>

      {error && <div className="error">{error}</div>}

      <div className="create-note bg-white p-4 rounded shadow mb-6">
        <h2 className="text-lg font-medium mb-3">Create New Note</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <form onSubmit={createNote} className="space-y-3">
          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <div className="flex justify-end">
            <Button type="submit" variant="success">
              Create Note
            </Button>
          </div>
        </form>

        {user?.role === "admin" && (
          <div className="mt-3">
            <Button onClick={upgradeSubscription}>Upgrade to Pro</Button>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-lg font-medium mb-3">
          Your Notes ({notes.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {notes.map((note) => (
            <div key={note._id} className="note p-4 bg-white rounded shadow">
              <h3 className="text-lg font-semibold">{note.title}</h3>
              <p className="mt-2 text-gray-700">{note.content}</p>
              <div className="mt-3 flex items-center justify-between">
                <small className="text-xs text-gray-500">
                  Created: {new Date(note.createdAt).toLocaleDateString()}
                </small>
                <Button
                  variant="destructive"
                  onClick={() => deleteNote(note._id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

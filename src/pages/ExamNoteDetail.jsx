// ExamNoteDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "@/api/apiClient";
import { useAuth } from "@/contexts/AuthContext";

const ExamNoteDetail = () => {
  const { subject } = useParams(); // gets "english", "mathematics", etc.
  const { user } = useAuth();
  const [notes, setNotes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await api.get(`/examNotes/${subject}`, {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        });
        setNotes(response.data);
      } catch (err) {
        console.error("Error fetching notes:", err);
        setError("Failed to load notes. You may not have access.");
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchNotes();
  }, [subject, user]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4 capitalize">{subject} Notes</h1>
      {notes && notes.length ? (
        <ul className="space-y-2">
          {notes.map((note) => (
            <li key={note.id} className="p-4 border rounded shadow">
              {note.title}
            </li>
          ))}
        </ul>
      ) : (
        <p>No notes available for this subject.</p>
      )}
    </div>
  );
};

export default ExamNoteDetail;

import { useState, useEffect } from "react";
import { request } from "../services/api";

export function useData(token) {
  const [topics, setTopics] = useState([]);
  const [todayReviews, setTodayReviews] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadData() {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [topicData, reviewData, historyData] = await Promise.all([
        request("/topics/", token),
        request("/reviews/today", token),
        request("/reviews/history", token),
      ]);
      setTopics(topicData || []);
      setTodayReviews(reviewData || []);
      setHistory(historyData || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) loadData();
  }, [token]);

  async function addTopic(title, notes) {
    try {
      await request("/topics/", token, {
        method: "POST",
        body: JSON.stringify({
          title,
          ...(notes?.trim() && { notes: notes.trim() }),
        }),
      });
      setMessage("Topic added successfully");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateTopic(id, title) {
    try {
      await request(`/topics/${id}`, token, {
        method: "PATCH",
        body: JSON.stringify({ title }),
      });
      setMessage("Topic updated");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTopic(id) {
    try {
      await request(`/topics/${id}`, token, { method: "DELETE" });
      setMessage("Topic deleted");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function getTopic(id) {
    try {
      return await request(`/topics/${id}`, token);
    } catch (err) {
      setError(err.message);
    }
  }

  async function completeReview(id) {
    try {
      await request(`/reviews/${id}/complete`, token, { method: "PATCH" });
      setMessage("Review completed!");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return {
    topics, todayReviews, history,
    loading, error, message,
    setMessage, setError,
    loadData, addTopic, updateTopic, deleteTopic, getTopic, completeReview,
  };
}
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "./Dashboard.css"

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [newScore, setNewScore] = useState("");

  const [charities, setCharities] = useState<any[]>([]);
  const [selectedCharity, setSelectedCharity] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      if (data.user) fetchScores(data.user.id);
    });

    fetchCharities();
  }, []);

  const fetchScores = async (userId: string) => {
    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (data) setScores(data);
  };

  const fetchCharities = async () => {
    const { data, error } = await supabase.from("charities").select("*");

    console.log("Charities:", data, error);

    if (data) setCharities(data);
  };

  const addScore = async () => {
    if (!user) return;

    const scoreValue = Number(newScore);

    if (!scoreValue || scoreValue < 1 || scoreValue > 45) {
      alert("Score must be between 1 and 45");
      return;
    }

    if (scores.length >= 5) {
      const oldest = scores[scores.length - 1];
      await supabase.from("scores").delete().eq("id", oldest.id);
    }

    const { error } = await supabase.from("scores").insert([
      {
        user_id: user.id,
        score: scoreValue,
      },
    ]);

    if (error) {
      console.log(error);
      alert(error.message);
    }

    setNewScore("");
    fetchScores(user.id);
  };

  const handleSubscribe = async () => {
    if (!user) return;

    const { error } = await supabase.from("subscriptions").insert([
      {
        user_id: user.id,
        status: "active",
      },
    ]);

    if (error) {
      console.log(error);
      alert(error.message);
    } else {
      alert("Subscribed successfully!");
    }
  };

  const runDraw = () => {
    const draw = Array.from({ length: 5 }, () =>
      Math.floor(Math.random() * 45),
    );

    let matchCount = 0;

    scores.forEach((s) => {
      if (draw.includes(s.score)) {
        matchCount++;
      }
    });

    let result = "";

    if (matchCount === 5) result = "🎉 Jackpot! 5 Match";
    else if (matchCount === 4) result = "🔥 4 Match";
    else if (matchCount === 3) result = "👍 3 Match";
    else result = "No significant match";

    alert(`Draw: ${draw.join(", ")}\nYour Match: ${matchCount}\n${result}`);
  };

  return (
   <div className="container">
      <h2>Dashboard</h2>

      <p>User: {user?.email}</p>

      <h3>Add Score</h3>
      <input
        placeholder="Enter score (1-45)"
        value={newScore}
        onChange={(e) => setNewScore(e.target.value)}
      />
      <button onClick={addScore}>Add</button>

      <h3>Your Scores</h3>
      <ul>
        {scores.map((s) => (
          <li key={s.id}>
            {s.score} - {new Date(s.created_at).toLocaleDateString()}
          </li>
        ))}
      </ul>

      <h3>Select Charity</h3>
      <select onChange={(e) => setSelectedCharity(e.target.value)}>
        <option value="">Select</option>
        {charities.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {selectedCharity && (
        <p>
          Selected Charity:{" "}
          {charities.find((c) => c.id === selectedCharity)?.name}
        </p>
      )}

      <button onClick={handleSubscribe} style={{ marginRight: "10px" }}>
        Subscribe
      </button>

      <button onClick={runDraw}>Run Draw</button>
    </div>
  );
}

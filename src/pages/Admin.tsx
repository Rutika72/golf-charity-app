import { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"

export default function Admin() {
  const [scores, setScores] = useState<any[]>([])

  useEffect(() => {
    fetchScores()
  }, [])

  const fetchScores = async () => {
    const { data } = await supabase.from("scores").select("*")
    if (data) setScores(data)
  }

  return (
    <div>
      <h2>Admin Panel</h2>

      <h3>All Scores</h3>
      <ul>
        {scores.map((s) => (
          <li key={s.id}>
            {s.score} - {s.user_id}
          </li>
        ))}
      </ul>
    </div>
  )
}
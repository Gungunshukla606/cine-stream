import { useState } from "react";

const moodMap = {
  happy: "comedy",
  sad: "drama",
  romantic: "romance",
  angry: "action",
  scared: "horror",
  excited: "adventure",
  bored: "thriller",
};

function MoodMatcher({ setQuery }) {
  const [mood, setMood] = useState("");

  const handleMoodSearch = () => {
    const lowerMood = mood.toLowerCase();
    const genre = moodMap[lowerMood];

    if (genre) {
      setQuery(genre);
    } else {
      alert("Mood not found. Try: happy, sad, romantic, angry 😅");
    }
  };

  return (
    <div className="mood-box">
      <input
        type="text"
        placeholder="How are you feeling?"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      />
      <button onClick={handleMoodSearch}>Find Movie</button>
    </div>
  );
}

export default MoodMatcher;

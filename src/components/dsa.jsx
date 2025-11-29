import React, { useState, useEffect } from "react";
import dsadata from "../data/dsadata.json";
import "./Dsa.css";
import { AiOutlineLike, AiFillLike, AiOutlineDislike, AiFillDislike } from "react-icons/ai";
console.log("DSA Data:", dsadata);

  export default function Dsa({ goBack }) {
    // Initialize data from localStorage or JSON
    const [data, setData] = useState(dsadata);

    
  

  const [searchTerm, setSearchTerm] = useState("");

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("dsaData", JSON.stringify(data));
  }, [data]);

  // Toggle solved status
  const handleSolvedChange = (topicId, questionIndex) => {
    const updatedData = data.map((topic) => {
      if (topic.id === topicId) {
        const updatedQuestions = topic.questions.map((q, i) => {
          if (i === questionIndex) {
            return { ...q, solved: !q.solved };
          }
          return q;
        });
        return { ...topic, questions: updatedQuestions };
      }
      return topic;
    });
    setData(updatedData);
  };

  // Handle like/dislike
  const handleLike = (topicId, questionIndex) => {
    const updatedData = data.map((topic) => {
      if (topic.id === topicId) {
        const updatedQuestions = topic.questions.map((q, i) => {
          if (i === questionIndex) {
            return { ...q, liked: !q.liked, disliked: false };
          }
          return q;
        });
        return { ...topic, questions: updatedQuestions };
      }
      return topic;
    });
    setData(updatedData);
  };

  const handleDislike = (topicId, questionIndex) => {
    const updatedData = data.map((topic) => {
      if (topic.id === topicId) {
        const updatedQuestions = topic.questions.map((q, i) => {
          if (i === questionIndex) {
            return { ...q, disliked: !q.disliked, liked: false };
          }
          return q;
        });
        return { ...topic, questions: updatedQuestions };
      }
      return topic;
    });
    setData(updatedData);
  };

  // Handle note changes
  const handleNoteChange = (topicId, questionIndex, newNote) => {
    const updatedData = data.map((topic) => {
      if (topic.id === topicId) {
        const updatedQuestions = topic.questions.map((q, i) => {
          if (i === questionIndex) {
            return { ...q, note: newNote };
          }
          return q;
        });
        return { ...topic, questions: updatedQuestions };
      }
      return topic;
    });
    setData(updatedData);
  };
  console.log("Current data:", data);

  return (
    <div>
      
      {/* Search Bar */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search questions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Topic Cards */}
      {data.map((topic) => {
        const completed = topic.questions.filter((q) => q.solved).length;
        const total = topic.questions.length;

        return (
          <section key={topic.id} className="topic-card">
            <h2>{topic.topic}</h2>
            <p>
              {completed} / {total} completed
            </p>

            <ul className="question-list">
              {topic.questions
                .filter(
                  (q) =>
                    q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    q.difficulty.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((q, i) => (
                  <li
                    key={i}
                    className={`question-item ${q.difficulty.toLowerCase()} ${
                      q.solved ? "solved" : ""
                    }`}
                  >
                    <div className="question-card">
                      <div className="card-header">
                        {/* Solved Checkbox */}
                        <input
                          className="checker"
                          type="checkbox"
                          checked={q.solved}
                          onChange={() => handleSolvedChange(topic.id, i)}
                        />

                        {/* Question Link */}
                        <a href={q.link} target="_blank" rel="noopener noreferrer">
                          {q.title}
                        </a>

                        <span className="diff">({q.difficulty})</span>

                        {/* Optional YouTube Link */}
                        <a
  href={q?.video?.trim() ? q.video : "#"}        // if no link, stay on page
  target={q?.video?.trim() ? "_blank" : "_self"} // open new tab only if valid
  rel="noopener noreferrer"
  className="youtube-link"
  onClick={(e) => {
    if (!q?.video?.trim()) {
      e.preventDefault();                        // stop default click
      alert("No video available for this question."); // optional message
    }
  }}
>
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png"
    alt="youtube"
    className="youtube-icon"
  />
</a>


                        {/* Like/Dislike */}
                        <div className="like-dislike-container">
                          {q.liked ? (
                            <AiFillLike
                              className="icon liked"
                              onClick={() => handleLike(topic.id, i)}
                            />
                          ) : (
                            <AiOutlineLike
                              className="icon"
                              onClick={() => handleLike(topic.id, i)}
                            />
                          )}

                          {q.disliked ? (
                            <AiFillDislike
                              className="icon disliked"
                              onClick={() => handleDislike(topic.id, i)}
                            />
                          ) : (
                            <AiOutlineDislike
                              className="icon"
                              onClick={() => handleDislike(topic.id, i)}
                            />
                          )}
                        </div>

                        {/* Note Box */}
                        <textarea
                          className="note-box"
                          placeholder="Add your key points here..."
                          value={q.note || ""}
                          onChange={(e) =>
                            handleNoteChange(topic.id, i, e.target.value)
                          }
                        ></textarea>
                      </div>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        );
      })}
      <button
  className="stylish-button"
  onClick={goBack}
  style={{ marginBottom: "10px" }}
>
  ← Back to Home
</button>

    </div>
  );
}

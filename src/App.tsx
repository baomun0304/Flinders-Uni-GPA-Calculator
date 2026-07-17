import { useState } from "react";
import { requiredAverage, maxGet, generateGradeMixes } from "./engine/goals";
import type { Progress } from "./engine/types";

function App() {
  const [topicsDone, setTopicsDone] = useState("0");
  const [currentGPA, setCurrentGPA] = useState("0");
  const [totalTopics, setTotalTopics] = useState("0");
  const [target, setTarget] = useState("0");
  const progress: Progress = { topicsDone: Number(topicsDone) || 0, currentGPA: Number(currentGPA) || 0, totalTopics: Number(totalTopics) || 0 };
  const targetNum = Number(target) || 0;
  const ceiling = maxGet(progress);
  const isPossible = targetNum <= ceiling;
  const invalidInput = progress.totalTopics < progress.topicsDone;
  const avg = requiredAverage(progress, targetNum);
  const mixes = generateGradeMixes(progress, targetNum); 

return (
  <div style={{ display: "flex", gap: "40px" }}>
    <div style={{ maxWidth: "300px" }}>
      <h2>How GPA is calculated</h2>
      <p>Each grade is worth a number of points:</p>
      <ul>
        <li>HD = 7</li>
        <li>DN = 6</li>
        <li>CR = 5</li>
        <li>P = 4</li>
        <li>F = 1.5</li>
      </ul>
      <p>GPA = (sum of grade points) ÷ (number of topics).</p>
      <p>
        To hit a target, we work out how many points your remaining topics
        still need to add up to, then find grade combinations that reach it.
      </p>
    </div>

    <div>
      <h1>Flinders GPA Goal Calculator</h1>

      <label>
        Topics done:
        <input
          type="number"
          value={topicsDone}
          onChange={(e) => setTopicsDone(e.target.value)}
        />
      </label>
      <br />

      <label>
        Current GPA:
        <input
          type="number"
          step="0.01"
          value={currentGPA}
          onChange={(e) => setCurrentGPA(e.target.value)}
        />
      </label>
      <br />

      <label>
        Total topics in degree:
        <input
          type="number"
          value={totalTopics}
          onChange={(e) => setTotalTopics(e.target.value)}
        />
      </label>
      <br />

      <label>
        Target GPA:
        <input
          type="number"
          step="0.01"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />
      </label>

      <hr />

      {invalidInput ? (
        <p>Topics done can't be more than your total topics.</p>
      ) : isPossible ? (
        <div>
          <p>Required average over remaining topics: {avg.toFixed(2)}</p>
          <p>Highest possible GPA (all HD): {ceiling.toFixed(2)}</p>
          <table>
            <thead>
              <tr><th>Then this many HD</th><th>Plus the rest as</th></tr>
            </thead>
            <tbody>
              {mixes.map((mix) => (
                <tr key={mix.restGrade}>
                  <td>{mix.hd} HD</td>
                  <td>{mix.rest} {mix.restGrade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Not possible - your maximum reachable GPA is {ceiling.toFixed(2)}.</p>
      )}
    </div>
  </div>
);
}

export default App;
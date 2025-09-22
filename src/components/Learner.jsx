import Score from './Score';

function Learner({ learner }) {
  return (
    <div className="learner">
      <h2>{learner.name}</h2>
      <p>{learner.bio}</p>
      <h3>Scores:</h3>
      <ul>
        {learner.scores.map((scoreObj, index) => (
          <Score key={index} score={scoreObj} />
        ))}
      </ul>
    </div>
  );
}

export default Learner;

import "../styles/Charts.css";

function ResultCard({ career }) {

  return (

    <div className="result-card">

      <h2>
        🎯 Predicted Career
      </h2>

      <p>
        {career}
      </p>

    </div>

  );

}

export default ResultCard;
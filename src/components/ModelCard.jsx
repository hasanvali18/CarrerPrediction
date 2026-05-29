import "../styles/modelcard.css";

function ModelCard({

  title = "ML Model",
  accuracy = "90%",
  icon = "🤖"

}) {

  // Convert Accuracy

  const accuracyValue =
    parseInt(accuracy);

  // Dynamic Color

  const getColor = () => {

    if (accuracyValue >= 90) {

      return "#22c55e";

    }

    if (accuracyValue >= 80) {

      return "#06b6d4";

    }

    return "#f59e0b";

  };

  const color = getColor();

  return (

    <div className="model-card">

      {/* BACKGROUND GLOW */}

      <div className="model-glow"></div>

      {/* TOP SECTION */}

      <div className="model-top">

        {/* ICON */}

        <div
          className="model-icon"
          style={{
            background:
              `linear-gradient(
                135deg,
                ${color},
                #3b82f6
              )`
          }}
        >

          {icon}

        </div>

        {/* STATUS */}

        <div className="model-status">

          <span className="status-dot"></span>

          Active

        </div>

      </div>

      {/* TITLE */}

      <h2 className="model-title">

        {title}

      </h2>

      {/* DESCRIPTION */}

      <p className="model-description">

        Advanced Machine Learning model
        used for intelligent career
        prediction and smart analysis.

      </p>

      {/* ACCURACY */}

      <div className="accuracy-section">

        <div className="accuracy-header">

          <span>
            Accuracy
          </span>

          <span
            className="accuracy-value"
            style={{
              color: color
            }}
          >

            {accuracy}

          </span>

        </div>

        {/* BAR */}

        <div className="accuracy-bar">

          <div
            className="accuracy-fill"
            style={{
              width: accuracy,
              background: color
            }}
          ></div>

        </div>

      </div>

      {/* STATS */}

      <div className="model-stats">

        <div className="stat-box">

          <h3>
            500+
          </h3>

          <p>
            Samples
          </p>

        </div>

        <div className="stat-box">

          <h3>
            AI
          </h3>

          <p>
            Smart Model
          </p>

        </div>

      </div>

      {/* FOOTER */}

      <div className="model-footer">

        <div className="footer-badge">

          ⚡ Fast

        </div>

        <div className="footer-badge">

          🎯 Accurate

        </div>

        <div className="footer-badge">

          🚀 ML Powered

        </div>

      </div>

    </div>

  );

}

export default ModelCard;
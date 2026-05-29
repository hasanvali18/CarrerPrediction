import "../styles/careeranalytics.css";

function CareerAnalytics() {

  return (

    <div className="analytics-container">

      {/* SKILL RADAR */}

      <div className="analytics-card">

        <h2 className="analytics-title">
          🔵 Skill Radar
        </h2>

        <div className="radar-wrapper">

          <div className="radar">

            <div className="radar-shape"></div>

            <div className="radar-dot top"></div>
            <div className="radar-dot right"></div>
            <div className="radar-dot bottom"></div>
            <div className="radar-dot left"></div>

          </div>

          <div className="radar-label top-text">
            Coding
            <br />
            4/10
          </div>

          <div className="radar-label right-text">
            Communication
            <br />
            4/10
          </div>

          <div className="radar-label bottom-text">
            Logic
            <br />
            4/10
          </div>

          <div className="radar-label left-text">
            Creativity
            <br />
            4/10
          </div>

        </div>

      </div>

      {/* CAREER SCORES */}

      <div className="analytics-card">

        <h2 className="analytics-title">
          🔵 Career Scores
        </h2>

        <div className="bar-chart">

          <div className="bar-item">

            <div
              className="bar orange"
              style={{ height: "100%" }}
            ></div>

            <span>
              Cybersecurity
            </span>

          </div>

          <div className="bar-item">

            <div
              className="bar green"
              style={{ height: "80%" }}
            ></div>

            <span>
              Mobile
            </span>

          </div>

          <div className="bar-item">

            <div
              className="bar blue"
              style={{ height: "65%" }}
            ></div>

            <span>
              Web
            </span>

          </div>

          <div className="bar-item">

            <div
              className="bar cyan"
              style={{ height: "55%" }}
            ></div>

            <span>
              AI
            </span>

          </div>

          <div className="bar-item">

            <div
              className="bar pink"
              style={{ height: "55%" }}
            ></div>

            <span>
              UI/UX
            </span>

          </div>

        </div>

      </div>

      {/* FEATURE IMPORTANCE */}

      <div className="analytics-card">

        <h2 className="analytics-title">
          🟡 Feature Importance
        </h2>

        <div className="feature-box">

          <div className="feature-item">

            <span>
              Coding
            </span>

            <div className="progress">

              <div
                className="progress-fill"
                style={{ width: "30%" }}
              ></div>

            </div>

          </div>

          <div className="feature-item">

            <span>
              Communication
            </span>

            <div className="progress">

              <div
                className="progress-fill"
                style={{ width: "10%" }}
              ></div>

            </div>

          </div>

          <div className="feature-item">

            <span>
              Logic
            </span>

            <div className="progress">

              <div
                className="progress-fill"
                style={{ width: "50%" }}
              ></div>

            </div>

          </div>

          <div className="feature-item">

            <span>
              Creativity
            </span>

            <div className="progress">

              <div
                className="progress-fill"
                style={{ width: "10%" }}
              ></div>

            </div>

          </div>

        </div>

      </div>

      {/* MODEL COMPARISON */}

      <div className="analytics-card">

        <h2 className="analytics-title">
          ⚪ Model Comparison
        </h2>

        <table className="model-table">

          <thead>

            <tr>

              <th>Model</th>
              <th>Accuracy</th>
              <th>Precision</th>
              <th>Recall</th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>Random Forest</td>
              <td>94%</td>
              <td>93%</td>
              <td>94%</td>

            </tr>

            <tr>

              <td>Decision Tree</td>
              <td>88%</td>
              <td>87%</td>
              <td>88%</td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default CareerAnalytics;
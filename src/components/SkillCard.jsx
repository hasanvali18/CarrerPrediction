import "../styles/skillcard.css";

function SkillCard({

  title = "",
  description = "",
  options = [],
  value = "",
  onChange = () => {}

}) {

  return (

    <div className="skill-card">

      {/* TOP */}

      <div className="skill-header">

        <div>

          <h2 className="skill-title">

            {title}

          </h2>

          <p className="skill-description">

            {description}

          </p>

        </div>

        {/* STATUS */}

        <div className="skill-status">

          Active

        </div>

      </div>

      {/* OPTIONS */}

      <div className="skill-buttons">

        {
          Array.isArray(options) &&

          options.map((option, index) => (

            <button
              key={index}
              className={
                value === option
                  ? "skill-btn active"
                  : "skill-btn"
              }
              onClick={() => onChange(option)}
            >

              {/* GLOW */}

              <span className="btn-glow"></span>

              {/* TEXT */}

              <span className="btn-text">

                {option}

              </span>

              {/* ACTIVE ICON */}

              {
                value === option && (

                  <span className="check-icon">

                    ✓

                  </span>

                )
              }

            </button>

          ))
        }

      </div>

      {/* FOOTER */}

      <div className="skill-footer">

        <div className="skill-progress">

          <div
            className="progress-fill"
            style={{
              width:
                value === "Basic" ||
                value === "Fair" ||
                value === "Low"
                  ? "35%"
                  : value === "Good" ||
                    value === "Strong" ||
                    value === "Medium"
                  ? "70%"
                  : "100%"
            }}
          ></div>

        </div>

        <span className="skill-level">

          {value} Level

        </span>

      </div>

    </div>

  );

}

export default SkillCard;
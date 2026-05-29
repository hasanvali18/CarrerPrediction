import "../styles/resultcard.css";

function ResultCard({ data }) {

  // ======================================
  // COURSES DATA
  // ======================================

  const courseData = {

    "AI Engineer": [

      {
        title: "Machine Learning",
        platform: "Coursera",
        duration: "3 Months"
      },

      {
        title: "Deep Learning",
        platform: "Udemy",
        duration: "2 Months"
      },

      {
        title: "Python AI",
        platform: "Google",
        duration: "1 Month"
      }

    ],

    "Data Scientist": [

      {
        title: "Data Science Bootcamp",
        platform: "Udemy",
        duration: "4 Months"
      },

      {
        title: "Python for Data Analysis",
        platform: "Coursera",
        duration: "2 Months"
      },

      {
        title: "SQL Masterclass",
        platform: "Scaler",
        duration: "1 Month"
      }

    ],

    "Web Developer": [

      {
        title: "React JS",
        platform: "Meta",
        duration: "2 Months"
      },

      {
        title: "Full Stack Development",
        platform: "Udemy",
        duration: "4 Months"
      },

      {
        title: "JavaScript Advanced",
        platform: "Coursera",
        duration: "1 Month"
      }

    ],

    "Cloud Engineer": [

      {
        title: "AWS Cloud",
        platform: "Amazon",
        duration: "2 Months"
      },

      {
        title: "Azure Fundamentals",
        platform: "Microsoft",
        duration: "1 Month"
      },

      {
        title: "Docker Kubernetes",
        platform: "Udemy",
        duration: "2 Months"
      }

    ],

    "Cybersecurity Analyst": [

      {
        title: "Ethical Hacking",
        platform: "EC Council",
        duration: "3 Months"
      },

      {
        title: "Network Security",
        platform: "Cisco",
        duration: "2 Months"
      },

      {
        title: "Cybersecurity Essentials",
        platform: "Coursera",
        duration: "1 Month"
      }

    ],

    "UI/UX Designer": [

      {
        title: "Figma UI Design",
        platform: "Udemy",
        duration: "1 Month"
      },

      {
        title: "UX Research",
        platform: "Google",
        duration: "2 Months"
      },

      {
        title: "Adobe XD",
        platform: "Coursera",
        duration: "1 Month"
      }

    ],

    "Mobile App Developer": [

      {
        title: "Flutter Development",
        platform: "Udemy",
        duration: "2 Months"
      },

      {
        title: "React Native",
        platform: "Meta",
        duration: "2 Months"
      },

      {
        title: "Android Development",
        platform: "Google",
        duration: "3 Months"
      }

    ],

    "DevOps Engineer": [

      {
        title: "Docker Complete Guide",
        platform: "Udemy",
        duration: "2 Months"
      },

      {
        title: "CI/CD Pipeline",
        platform: "Coursera",
        duration: "1 Month"
      },

      {
        title: "Kubernetes Masterclass",
        platform: "Google",
        duration: "3 Months"
      }

    ]

  };

  // ======================================
  // GET COURSES
  // ======================================

  const courses =
    courseData[data.career] || [];

  // ======================================
  // UI
  // ======================================

  return (

    <div className="result-card">

      {/* HEADER */}

      <div className="career-header">

        <div className="career-icon">

          {data.icon}

        </div>

        <div>

          <h2 className="career-title">

            {data.career}

          </h2>

          <p className="career-tagline">

            AI Recommended Career Path

          </p>

        </div>

      </div>

      {/* DESCRIPTION */}

      <p className="career-description">

        {data.description}

      </p>

      {/* INFO */}

      <div className="career-info">

        <div className="info-box">

          <h4>
            💰 Salary
          </h4>

          <p>
            {data.salary}
          </p>

        </div>

        <div className="info-box">

          <h4>
            📈 Growth
          </h4>

          <p>
            {data.growth}
          </p>

        </div>

      </div>

      {/* SKILLS */}

      <div className="skills-section">

        <h3>

          🚀 Required Skills

        </h3>

        <div className="skills-list">

          {

            data.skills.map(

              (skill, index) => (

                <span

                  key={index}

                  className="skill-badge"

                >

                  {skill}

                </span>

              )

            )

          }

        </div>

      </div>

      {/* COURSES */}

      <div className="courses-section">

        <h3>

          🎓 Recommended Courses

        </h3>

        <div className="courses-grid">

          {

            courses.map(

              (course, index) => (

                <div

                  key={index}

                  className="course-card"

                >

                  <h4>

                    📚 {course.title}

                  </h4>

                  <p>

                    Platform:
                    {course.platform}

                  </p>

                  <span>

                    ⏳ {course.duration}

                  </span>

                </div>

              )

            )

          }

        </div>

      </div>

      {/* FOOTER */}

      <div className="career-footer">

        <div className="footer-badge">

          🚀 AI Powered

        </div>

        <div className="footer-badge">

          📊 Smart Prediction

        </div>

        <div className="footer-badge">

          🔥 Trending Career

        </div>

      </div>

    </div>

  );

}

export default ResultCard;
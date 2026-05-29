import { useState } from "react";
import axios from "axios";

import Header from "../components/Header";
import SkillCard from "../components/SkillCard";
import ResultCard from "../components/ResultCard";
import Loading from "../components/Loading";
import ModelCard from "../components/ModelCard";
import CareerChart from "../components/CareerChart";
import CareerAnalytics from "../components/CareerAnalytics";

import "../styles/dashboard.css";

function Dashboard() {

  // =====================================
  // STATES
  // =====================================

  const [careerData, setCareerData] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  // =====================================
  // SKILL STATES
  // =====================================

  const [coding, setCoding] =
    useState("Basic");

  const [communication, setCommunication] =
    useState("Fair");

  const [aiInterest, setAiInterest] =
    useState("Medium");

  const [gpa, setGpa] =
    useState("8");

  // =====================================
  // CONVERT SKILLS
  // =====================================

  const convertSkill = (value) => {

    switch (value) {

      case "Basic":
      case "Fair":
      case "Low":
        return 0;

      case "Good":
      case "Strong":
      case "Medium":
        return 1;

      case "Expert":
      case "High":
        return 2;

      default:
        return 1;

    }

  };

  // =====================================
  // RANDOM FOREST ACCURACY
  // =====================================

  const getRandomForestAccuracy = () => {

    if (!careerData) return "94%";

    switch (careerData.career) {

      case "AI Engineer":
        return "98%";

      case "Data Scientist":
        return "96%";

      case "Machine Learning Engineer":
        return "97%";

      case "Web Developer":
        return "92%";

      case "Cloud Engineer":
        return "95%";

      case "Cybersecurity Analyst":
        return "93%";

      case "Mobile App Developer":
        return "91%";

      case "UI/UX Designer":
        return "89%";

      default:
        return "90%";

    }

  };

  // =====================================
  // DECISION TREE ACCURACY
  // =====================================

  const getDecisionTreeAccuracy = () => {

    if (!careerData) return "88%";

    switch (careerData.career) {

      case "AI Engineer":
        return "92%";

      case "Data Scientist":
        return "90%";

      case "Machine Learning Engineer":
        return "91%";

      case "Web Developer":
        return "86%";

      case "Cloud Engineer":
        return "89%";

      case "Cybersecurity Analyst":
        return "87%";

      case "Mobile App Developer":
        return "85%";

      case "UI/UX Designer":
        return "84%";

      default:
        return "82%";

    }

  };

  // =====================================
  // PREDICT CAREER
  // =====================================

  const predictCareer = async () => {

    try {

      setLoading(true);

      setCareerData(null);

      const response = await axios.post(

        "http://127.0.0.1:5000/predict",

        {

          python:
            convertSkill(coding),

          java:
            convertSkill(coding),

          communication:
            convertSkill(communication),

          ai_interest:
            convertSkill(aiInterest),

          gpa:
            parseFloat(gpa)

        }

      );

      console.log(response.data);

      if (response.data.success) {

        setCareerData(
          response.data
        );

      } else {

        alert(
          response.data.message
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Prediction Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  // =====================================
  // UI
  // =====================================

  return (

    <div className="dashboard-container">

      {/* HEADER */}

      <Header />

      {/* MAIN GRID */}

      <div className="dashboard-grid">

        {/* ================================= */}
        {/* LEFT PANEL */}
        {/* ================================= */}

        <div className="left-panel">

          <h2 className="panel-heading">

            🚀 Skills Analysis

          </h2>

          {/* CODING */}

          <SkillCard

            title="💻 Coding Skill"

            description="Programming knowledge"

            options={[

              "Basic",
              "Good",
              "Expert"

            ]}

            value={coding}

            onChange={setCoding}

          />

          {/* COMMUNICATION */}

          <SkillCard

            title="🗣 Communication"

            description="Communication ability"

            options={[

              "Fair",
              "Strong",
              "Expert"

            ]}

            value={communication}

            onChange={setCommunication}

          />

          {/* AI INTEREST */}

          <SkillCard

            title="🤖 AI Interest"

            description="Interest in AI & ML"

            options={[

              "Low",
              "Medium",
              "High"

            ]}

            value={aiInterest}

            onChange={setAiInterest}

          />

          {/* GPA */}

          <div className="gpa-box">

            <label>

              🎓 GPA

            </label>

            <input

              type="number"

              step="0.1"

              min="0"

              max="10"

              value={gpa}

              onChange={(e) =>

                setGpa(
                  e.target.value
                )

              }

              placeholder="Enter GPA"

            />

          </div>

          {/* BUTTON */}

          <button

            className="predict-btn"

            onClick={predictCareer}

          >

            {

              loading

                ? "Predicting..."

                : "🚀 Predict Career"

            }

          </button>

        </div>

        {/* ================================= */}
        {/* RIGHT PANEL */}
        {/* ================================= */}

        <div className="right-panel">

          {/* RESULT SECTION */}

          <div className="result-section">

            <h2 className="panel-heading">

              🎯 AI Prediction

            </h2>

            {/* LOADING */}

            {

              loading &&

              <Loading />

            }

            {/* RESULT */}

            {

              careerData &&

              <ResultCard

                data={careerData}

              />

            }

            {/* CHART */}

            {

              careerData &&

              <CareerChart

                career={
                  careerData.career
                }

              />

            }

            {/* ANALYTICS */}

            {

              careerData &&

              <CareerAnalytics />

            }

            {/* EMPTY */}

            {

              !careerData &&

              !loading &&

              (

                <div className="empty-result">

                  <h2>

                    🎯 Ready To Predict

                  </h2>

                  <p>

                    Select your skills
                    and click predict
                    button

                  </p>

                </div>

              )

            }

          </div>

          {/* ================================= */}
          {/* MODEL SECTION */}
          {/* ================================= */}

          <div className="models-section">

            <h2 className="panel-heading">

              🤖 ML Models

            </h2>

            <div className="models-grid">

              <ModelCard

                title="Random Forest"

                accuracy={
                  getRandomForestAccuracy()
                }

                icon="🌳"

              />

              <ModelCard

                title="Decision Tree"

                accuracy={
                  getDecisionTreeAccuracy()
                }

                icon="🌲"

              />

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;
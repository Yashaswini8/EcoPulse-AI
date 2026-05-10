import React, {
  useState,
  useEffect,
} from "react";

import "./index.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {

  /* LOGIN STATE */
  const [loggedIn, setLoggedIn] =
    useState(false);

  /* LOADING STATE */
  const [loading, setLoading] =
    useState(false);

  /* PAGE STATE */
  const [activePage, setActivePage] =
    useState("dashboard");

  /* ECO STATES */
  const [ecoScore, setEcoScore] =
    useState(82);

  const [coins, setCoins] =
    useState(250);

  const [actionMessage, setActionMessage] =
    useState("");

  /* CHATBOT */
  const [chatInput, setChatInput] =
    useState("");

  const [chatMessages, setChatMessages] =
    useState([
      {
        sender: "AI",
        text:
          "Hello 👋 I'm EcoPulse AI. Ask me about sustainable travel, food, or shopping.",
      },
    ]);

  /* CHART DATA */
  const data = [
    { day: "Mon", carbon: 20 },
    { day: "Tue", carbon: 35 },
    { day: "Wed", carbon: 28 },
    { day: "Thu", carbon: 50 },
    { day: "Fri", carbon: 65 },
    { day: "Sat", carbon: 80 },
    { day: "Sun", carbon: 92 },
  ];

  /* LOGIN FUNCTION */
  const handleLogin = () => {

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      setLoggedIn(true);

    }, 2000);
  };

  /* CHATBOT FUNCTION */
  const sendMessage = () => {

    if (!chatInput) return;

    const updatedMessages = [
      ...chatMessages,
      {
        sender: "User",
        text: chatInput,
      },
    ];

    let aiReply =
      "Choosing sustainable options helps reduce environmental impact 🌱";

    if (
      chatInput
        .toLowerCase()
        .includes("travel")
    ) {
      aiReply =
        "Metro and bike taxis are greener travel choices 🚆";
    }

    if (
      chatInput
        .toLowerCase()
        .includes("food")
    ) {
      aiReply =
        "Plant-based meals reduce food-mile emissions 🍔";
    }

    if (
      chatInput
        .toLowerCase()
        .includes("shopping")
    ) {
      aiReply =
        "Eco-delivery reduces packaging waste 📦";
    }

    updatedMessages.push({
      sender: "AI",
      text: aiReply,
    });

    setChatMessages(updatedMessages);

    setChatInput("");
  };

  /* BUTTON ACTIONS */
  const handleAction = (
    text,
    score,
    reward
  ) => {

    setActionMessage(text);

    setEcoScore(
      ecoScore + score
    );

    setCoins(
      coins + reward
    );
  };

  /* LOGIN SCREEN */
  if (!loggedIn && !loading) {

    return (

      <div className="loginPage">

        <div className="loginCard">

          <div className="loadingEarth">
            🌍
          </div>

          <h1>
            EcoPulse AI
          </h1>

          <p>
            Sustainable Decisions.
            Smarter Future.
          </p>

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button
            className="loginBtn"
            onClick={handleLogin}
          >
            Login
          </button>

          <button
            className="guestBtn"
            onClick={handleLogin}
          >
            Continue as Guest
          </button>

        </div>

      </div>
    );
  }

  /* LOADING SCREEN */
  if (loading) {

    return (

      <div className="loadingScreen">

        <div className="loadingEarth">
          🌍
        </div>

        <h1>
          EcoPulse AI
        </h1>

        <p>
          Loading Sustainable Intelligence...
        </p>

      </div>
    );
  }

  /* MAIN DASHBOARD */
  return (

    <div className="app">

      {/* HEADER */}
      <div className="header">

        <h1 className="logo">
          EcoPulse AI 🌍
        </h1>

        <div className="userCard">
          Welcome Back 🌱
        </div>

      </div>

      {/* MAIN GRID */}
      <div className="mainGrid">

        {/* SIDEBAR */}
        <div className="card sidebar">

          <h2>Your Eco Score</h2>

          <div className="ecoCircle">
            {ecoScore}
          </div>

          <div className="rewardBox">

            <h3>
              Eco Coins 🪙
            </h3>

            <h1>{coins}</h1>

          </div>

          <div className="menu">

            <MenuItem
              text="🏠 Dashboard"
              onClick={() =>
                setActivePage(
                  "dashboard"
                )
              }
            />

            <MenuItem
              text="🚆 Travel"
              onClick={() =>
                setActivePage(
                  "travel"
                )
              }
            />

            <MenuItem
              text="🍔 Food"
              onClick={() =>
                setActivePage(
                  "food"
                )
              }
            />

            <MenuItem
              text="🛍️ Shopping"
              onClick={() =>
                setActivePage(
                  "shopping"
                )
              }
            />

            <MenuItem
              text="🏆 Rewards"
              onClick={() =>
                setActivePage(
                  "rewards"
                )
              }
            />

            <MenuItem
              text="🤖 AI Assistant"
              onClick={() =>
                setActivePage(
                  "assistant"
                )
              }
            />

          </div>

        </div>

        {/* CONTENT */}
        <div className="card contentArea">

          {actionMessage && (

            <div className="actionPopup">

              {actionMessage}

            </div>
          )}

          {/* DASHBOARD */}
          {activePage ===
            "dashboard" && (

            <div>

              <h1>
                🌍 Sustainability Dashboard
              </h1>

              <div className="statsGrid">

                <StatCard
                  title="Carbon Saved"
                  value="9,200kg"
                  icon="🌱"
                />

                <StatCard
                  title="Eco Decisions"
                  value="1,240"
                  icon="📊"
                />

                <StatCard
                  title="Trees Protected"
                  value="760"
                  icon="🌳"
                />

              </div>

              {/* CHART */}
              <div className="chartCard">

                <h2>
                  📊 Weekly Sustainability Analytics
                </h2>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >

                  <LineChart data={data}>

                    <XAxis dataKey="day" />

                    <YAxis />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="carbon"
                      stroke="#22c55e"
                      strokeWidth={4}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>

            </div>
          )}

          {/* TRAVEL */}
          {activePage ===
            "travel" && (

            <div>

              <h1>
                🚆 Travel Decisions
              </h1>

              <div className="foodGrid">

                <Card
                  emoji="🚆"
                  title="Metro"
                  text="Lowest emissions and most sustainable option."
                  button="Choose Metro"
                  onClick={() =>
                    handleAction(
                      "🚆 Metro selected! You saved 2.3kg CO₂ 🌱",
                      5,
                      15
                    )
                  }
                />

                <Card
                  emoji="🛵"
                  title="Bike Taxi"
                  text="Moderate emissions with faster travel."
                  button="Choose Bike"
                  onClick={() =>
                    handleAction(
                      "🛵 Bike taxi selected!",
                      3,
                      10
                    )
                  }
                />

                <Card
                  emoji="🚕"
                  title="Cab"
                  text="High emissions and larger environmental impact."
                  button="Choose Cab"
                  onClick={() =>
                    handleAction(
                      "🚕 Cab selected. Higher emissions generated.",
                      -3,
                      -5
                    )
                  }
                />

              </div>

            </div>
          )}

          {/* FOOD */}
          {activePage ===
            "food" && (

            <div>

              <h1>
                🍔 Sustainable Food Choices
              </h1>

              <div className="foodGrid">

                <Card
                  emoji="🥗"
                  title="Plant-Based Meal"
                  text="Produces 70% lower emissions than meat meals."
                  button="Choose Meal"
                  onClick={() =>
                    handleAction(
                      "🥗 Plant-based meal selected!",
                      5,
                      15
                    )
                  }
                />

                <Card
                  emoji="🍱"
                  title="Local Restaurant"
                  text="Supports local businesses and reduces food miles."
                  button="Order Local"
                  onClick={() =>
                    handleAction(
                      "🍱 Local restaurant selected!",
                      4,
                      12
                    )
                  }
                />

                <Card
                  emoji="♻️"
                  title="Reusable Packaging"
                  text="Helps reduce plastic waste and pollution."
                  button="Select Packaging"
                  onClick={() =>
                    handleAction(
                      "♻️ Reusable packaging selected!",
                      3,
                      10
                    )
                  }
                />

              </div>

            </div>
          )}

          {/* SHOPPING */}
          {activePage ===
            "shopping" && (

            <div>

              <h1>
                🛍️ Smart Shopping
              </h1>

              <div className="foodGrid">

                <Card
                  emoji="📦"
                  title="Eco Delivery"
                  text="Slower delivery reduces transport emissions."
                  button="Select Delivery"
                  onClick={() =>
                    handleAction(
                      "📦 Eco delivery selected!",
                      5,
                      20
                    )
                  }
                />

                <Card
                  emoji="🌱"
                  title="Sustainable Products"
                  text="Eco-friendly recyclable alternatives."
                  button="View Products"
                  onClick={() =>
                    handleAction(
                      "🌱 Sustainable products selected!",
                      4,
                      15
                    )
                  }
                />

                <Card
                  emoji="♻️"
                  title="Low Packaging"
                  text="Minimal packaging waste and reduced pollution."
                  button="Choose Packaging"
                  onClick={() =>
                    handleAction(
                      "♻️ Low packaging selected!",
                      3,
                      12
                    )
                  }
                />

              </div>

            </div>
          )}

          {/* REWARDS */}
          {activePage ===
            "rewards" && (

            <div>

              <h1>
                🏆 Rewards & Achievements
              </h1>

              <div className="rewardGrid">

                <RewardCard
                  emoji="🌍"
                  title="Green Traveler"
                  points="+120 Coins"
                />

                <RewardCard
                  emoji="🛍️"
                  title="Eco Shopper"
                  points="+90 Coins"
                />

                <RewardCard
                  emoji="🌱"
                  title="Planet Saver"
                  points="+250 Coins"
                />

              </div>

            </div>
          )}

          {/* AI ASSISTANT */}
          {activePage ===
            "assistant" && (

            <div>

              <h1>
                🤖 Eco AI Assistant
              </h1>

              <div className="chatbotPanel">

                <div className="chatMessages">

                  {chatMessages.map(
                    (msg, index) => (

                      <div
                        key={index}
                        className={
                          msg.sender ===
                          "AI"
                            ? "aiMessage"
                            : "userMessage"
                        }
                      >
                        {msg.text}
                      </div>
                    )
                  )}

                </div>

                <div className="chatInputArea">

                  <input
                    type="text"
                    placeholder="Ask EcoPulse AI..."
                    value={chatInput}
                    onChange={(e) =>
                      setChatInput(
                        e.target.value
                      )
                    }
                  />

                  <button
                    onClick={sendMessage}
                  >
                    Send
                  </button>

                </div>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

function MenuItem({
  text,
  onClick,
}) {

  return (

    <div
      className="menuItem"
      onClick={onClick}
    >
      {text}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}) {

  return (

    <div className="statCard">

      <div className="cardEmoji">
        {icon}
      </div>

      <h3>{title}</h3>

      <h1>{value}</h1>

    </div>
  );
}

function Card({
  emoji,
  title,
  text,
  button,
  onClick,
}) {

  return (

    <div className="foodCard">

      <div className="cardEmoji">
        {emoji}
      </div>

      <h2>{title}</h2>

      <p>{text}</p>

      <button
        className="chooseBtn"
        onClick={onClick}
      >
        {button}
      </button>

    </div>
  );
}

function RewardCard({
  emoji,
  title,
  points,
}) {

  return (

    <div className="rewardCard">

      <div className="cardEmoji">
        {emoji}
      </div>

      <h2>{title}</h2>

      <h1>{points}</h1>

    </div>
  );
}

export default App;
import { useState } from "react";

function App() {

  // Button alert state
  const [showMessage, setShowMessage] =
    useState(false);

  // Badge click state
  const [badgeClicked, setBadgeClicked] =
    useState(false);

  return (

    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh"
      }}
    >

      {/* Heading */}
      <h1
        style={{
          color: "blue",
          marginBottom: "30px"
        }}
      >
        Component Library Demo
      </h1>

      {/* Button */}
      <button

        onClick={() =>
          setShowMessage(true)
        }

        style={{
          padding: "12px 20px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        Click Me
      </button>

      {/* Alert after button click */}
      {showMessage && (

        <div
          style={{
            backgroundColor: "lightgreen",
            padding: "15px",
            width: "300px",
            borderRadius: "10px",
            marginBottom: "20px"
          }}
        >
          Button Clicked Successfully!
        </div>

      )}

      {/* User Card */}
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.1)",

          marginBottom: "20px",
          width: "320px"
        }}
      >

        <h2>User Card</h2>

        <p>John Doe</p>

        <p>Frontend Developer</p>

      </div>

      {/* Input Field */}
      <div style={{ marginBottom: "20px" }}>

        <label>Email</label>

        <br />

        <input
          type="text"
          placeholder="Enter email"

          style={{
            padding: "10px",
            width: "300px",
            marginTop: "10px"
          }}
        />

      </div>

      {/* Clickable Badge */}
      <div>

        <div

          onClick={() =>
            setBadgeClicked(true)
          }

          style={{
            backgroundColor: "orange",
            color: "white",
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          NEW
        </div>

        <br />
        <br />

        {/* Badge message */}
        {badgeClicked && (

          <div
            style={{
              backgroundColor: "#dbeafe",
              padding: "12px",
              width: "250px",
              borderRadius: "10px"
            }}
          >
            New Feature Opened!
          </div>

        )}

      </div>

    </div>
  );
}

export default App;
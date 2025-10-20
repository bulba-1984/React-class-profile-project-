import React, { Component } from "react";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Footballeur argentin, légende du FC Barcelone et champion du monde 2022.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/8/89/Lionel_Messi_20180626.jpg",
        profession: "Joueur de football"
      },
      show: false,
      mountedTime: 0
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prevState) => ({ show: !prevState.show }));
  };

  render() {
    const { person, show, mountedTime } = this.state;
    return (
      <div
        style={{
          backgroundImage: "url('https://share.google/images/K6FlzsWbaG5nTUQNM')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Segoe UI, sans-serif"
        }}
      >
        <h1 style={{ color: "#00d8ff" }}>Mon Profil React ⚓ YFZ 2025 Bulba</h1>

        <button
          onClick={this.toggleShow}
          style={{
            backgroundColor: "#00d8ff",
            border: "none",
            color: "#121212",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            marginBottom: "20px",
            boxShadow: "0 0 10px #00d8ff"
          }}
        >
          {show ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {show && (
          <div
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.7)",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              width: "300px",
              boxShadow: "0 0 20px rgba(0,0,0,0.3)"
            }}
          >
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "10px",
                boxShadow: "0 0 10px #00d8ff"
              }}
            />
            <h2>{person.fullName}</h2>
            <h4 style={{ color: "#00d8ff" }}>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        <p style={{ marginTop: "20px" }}>
          ⏱ Temps écoulé depuis le montage : {mountedTime} secondes
        </p>
      </div>
    );
  }
}

export default App;

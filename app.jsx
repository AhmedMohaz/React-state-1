import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Ada Lovelace",
        bio: "Mathematician, writer, and early computer scientist.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Ada_Lovelace_portrait.jpg/330px-Ada_Lovelace_portrait.jpg",
        profession: "Mathematician"
      },
      shows: false,
      timeSinceMount: 0
    };
  }

  toggleShow = () => {
    this.setState(prev => ({ shows: !prev.shows }));
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState(prev => ({
        timeSinceMount: prev.timeSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div style={styles.container}>
        <h1>Class-Based Component Checkpoint</h1>
        <button onClick={this.toggleShow} style={styles.button}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={styles.card}>
            <img src={Person.imgSrc} alt={Person.fullName} style={styles.image} />
            <h2>{Person.fullName}</h2>
            <p><strong>Bio:</strong> {Person.bio}</p>
            <p><strong>Profession:</strong> {Person.profession}</p>
          </div>
        )}

        <p style={styles.timer}>
          ⏱ Time since mount: {timeSinceMount} seconds
        </p>
      </div>
    );
  }
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif'
  },
  button: {
    padding: '10px 20px',
    margin: '20px',
    fontSize: '16px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#007bff',
    color: '#fff'
  },
  card: {
    margin: '20px auto',
    padding: '20px',
    width: '300px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    backgroundColor: '#fafafa'
  },
  image: {
    width: '100%',
    borderRadius: '8px'
  },
  timer: {
    marginTop: '1rem',
    fontSize: '1.2rem',
    color: '#555'
  }
};

export default App;

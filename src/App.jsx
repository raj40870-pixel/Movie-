// App.jsx
import React from 'react';
import './App.css';
import './Index.css';
import { movieData } from './Data';

function App() {
  return (
      <div className="app">
            <nav className="navbar">
                    <div className="logo">MOVIE FLIX</div>
                            <select className="lang-btn">
                                      <option>English</option>
                                                <option>Hindi</option>
                                                        </select>
                                                              </nav>

                                                                    <div className="main-bg">
                                                                            <h1 style={{fontSize: '3rem'}}>Movies, TV Shows & More</h1>
                                                                                    <p style={{fontSize: '1.5rem'}}>Watch anywhere. Cancel anytime.</p>
                                                                                          </div>

                                                                                                <div className="card-container">
                                                                                                        {movieData.map((movie) => (
                                                                                                                  <div key={movie.id} className="movie-card">
                                                                                                                              <img src={movie.img} alt={movie.title} />
                                                                                                                                          <p style={{marginTop: '10px'}}>{movie.title}</p>
                                                                                                                                                    </div>
                                                                                                                                                            ))}
                                                                                                                                                                  </div>

                                                                                                                                                                        <footer className="footer">
                                                                                                                                                                                <h2 className="footer-red">Watch With Us</h2>
                                                                                                                                                                                        <p>Stream unlimited movies & shows anytime, anywhere.</p>
                                                                                                                                                                                                <p style={{marginTop: '15px', color: '#888'}}>© 2024 Watch With Us. All rights reserved.</p>
                                                                                                                                                                                                      </footer>
                                                                                                                                                                                                          </div>
                                                                                                                                                                                                            );
                                                                                                                                                                                                            }

                                                                                                                                                                                                            export default App;
                                                                                                                                                                                                      // App.jsx
                                                                                                                                                                                                      import React from 'react';
                                                                                                                                                                                                      import './App.css';
                                                                                                                                                                                                      import './Index.css';
                                                                                                                                                                                                      import { movieData } from './Data';

                                                                                                                                                                                                      function App() {
                                                                                                                                                                                                        return (
                                                                                                                                                                                                            <div className="app">
                                                                                                                                                                                                                  <nav className="navbar">
                                                                                                                                                                                                                          <div className="logo">MOVIE FLIX</div>
                                                                                                                                                                                                                                  <select className="lang-btn">
                                                                                                                                                                                                                                            <option>English</option>
                                                                                                                                                                                                                                                      <option>Hindi</option>
                                                                                                                                                                                                                                                              </select>
                                                                                                                                                                                                                                                                    </nav>

                                                                                                                                                                                                                                                                          <div className="main-bg">
                                                                                                                                                                                                                                                                                  <h1 style={{fontSize: '3rem'}}>Movies, TV Shows & More</h1>
                                                                                                                                                                                                                                                                                          <p style={{fontSize: '1.5rem'}}>Watch anywhere. Cancel anytime.</p>
                                                                                                                                                                                                                                                                                                </div>

                                                                                                                                                                                                                                                                                                      <div className="card-container">
                                                                                                                                                                                                                                                                                                              {movieData.map((movie) => (
                                                                                                                                                                                                                                                                                                                        <div key={movie.id} className="movie-card">
                                                                                                                                                                                                                                                                                                                                    <img src={movie.img} alt={movie.title} />
                                                                                                                                                                                                                                                                                                                                                <p style={{marginTop: '10px'}}>{movie.title}</p>
                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                  ))}
                                                                                                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                                                                                                              <footer className="footer">
                                                                                                                                                                                                                                                                                                                                                                                      <h2 className="footer-red">Watch With Us</h2>
                                                                                                                                                                                                                                                                                                                                                                                              <p>Stream unlimited movies & shows anytime, anywhere.</p>
                                                                                                                                                                                                                                                                                                                                                                                                      <p style={{marginTop: '15px', color: '#888'}}>© 2024 Watch With Us. All rights reserved.</p>
                                                                                                                                                                                                                                                                                                                                                                                                            </footer>
                                                                                                                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                                                                                                  export default App;
                                                                                                                                                                                                                                                                                                                                                                                                                        
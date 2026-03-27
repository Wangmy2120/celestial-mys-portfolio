import React from 'react';
import { ProjectProvider } from './contexts/ProjectContext';
import Home from './pages/Home';
import './App.css';
import './styles/rdr-theme.css';

function App() {
  return (
    <ProjectProvider>
      <div className="App">
        <Home />
      </div>
    </ProjectProvider>
  );
}

export default App;

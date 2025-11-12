import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SwipePage from './pages/SwipePage';
import FavoritesPage from './pages/FavoritesPage';
import AgentPage from './pages/AgentPage';
import AuthProvider from './auth/AuthProvider';
import AuthControls from './auth/AuthControls';

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ maxWidth:980, margin:'0 auto', padding:12 }}>
          <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h1 style={{margin:0}}>House Swipe</h1>
            <nav>
              <Link style={{marginRight:12}} to="/">Swipe</Link>
              <Link style={{marginRight:12}} to="/favorites">Favorites</Link>
              <Link to="/agent">Agent</Link>
            </nav>
            <AuthControls />
          </header>
          <main style={{marginTop:18}}>
            <Routes>
              <Route path="/" element={<SwipePage/>} />
              <Route path="/favorites" element={<FavoritesPage/>} />
              <Route path="/agent" element={<AgentPage/>} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

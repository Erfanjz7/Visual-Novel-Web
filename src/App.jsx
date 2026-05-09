import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainMenu from "./Screens/MainMenu"
import SakuraFrame from './components/ui/SakuraFrame'
import SakuraBackground from './components/ui/SakuraBackground'
import BlackboardLoading from './Screens/BlackboardLoading'
import SettingsScreen from './Screens/SettingsScreen'

function App() {
  
  return (
      <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <BlackboardLoading
              dialogue="Welcome to Sakura Academy... A new story begins today."
              navigateTo="/main-menu"
            />
          }
        />
        <Route
          path="/main-menu"
          element={
            <>
              <SakuraBackground />
                <MainMenu />
                <SakuraFrame />
            </>
          }
        />

        <Route path="/settings" element={
          <>
            <SettingsScreen />
            <SakuraBackground />
            <SakuraFrame />
          </>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App

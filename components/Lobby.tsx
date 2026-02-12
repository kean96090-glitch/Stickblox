import React, { useState, useEffect } from 'react';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';

const PYTHON_LAUNCHER_CODE = `
import time
import sys
import random
import os

def launch_stickblox():
    # Clear screen for dramatic effect
    os.system('cls' if os.name == 'nt' else 'clear')
    
    print("--------------------------------------------------")
    print("   STICKBLOX ULTIMATE LAUNCHER - v.EX.E           ")
    print("--------------------------------------------------")
    print("")
    
    # 1. The requested prompt
    username = input("ENTER USERNAME SO WE CAN HACK AND LAUNCH THE GAME CLIENTS: ")
    
    print(f"\\n[SYSTEM] Target identified: {username}")
    print("[SYSTEM] Injecting payload into mainframe...")
    time.sleep(1)
    
    # 2. "py with mixed exe" simulation
    print("[LOADER] Parsing mixed .py/.exe binaries...")
    progress = ["[|]", "[/]", "[-]", "[\\\\]"]
    for i in range(20):
        time.sleep(0.1)
        sys.stdout.write(f"\\r{progress[i % 4]} Compiling shaders and logic... {i*5}%")
        sys.stdout.flush()
    
    print("\\n[SUCCESS] Binary mixed successfully.")
    
    print("\\n[CLIENT] Establishing connection to StickBlox Servers...")
    time.sleep(1.5)
    
    print("--------------------------------------------------")
    print("   GAME CLIENT LAUNCHED - GO TO YOUR BROWSER      ")
    print("--------------------------------------------------")
    print("Keep this window open for optimal performance.")
    print("Press Enter to close the launcher...")
    input()

if __name__ == "__main__":
    launch_stickblox()
`;

export const Lobby: React.FC = () => {
  const { joinGame } = useGame();
  const { user, logout } = useAuth();
  
  const [selectedServerId, setSelectedServerId] = useState<string | null>(null);
  const [launcherStep, setLauncherStep] = useState<'idle' | 'checking' | 'launching'>('idle');

  const servers = [
    { id: '1', name: 'Stick City', players: 0, max: 20 },
    { id: '2', name: 'Obby Parkour', players: 0, max: 10 },
    { id: '3', name: 'Free Roam', players: 0, max: 30 },
    { id: '4', name: 'Battle Arena', players: 0, max: 8 },
  ];

  const handlePlayClick = (serverId: string) => {
    setSelectedServerId(serverId);
    setLauncherStep('checking');
  };

  const downloadLauncher = () => {
    const blob = new Blob([PYTHON_LAUNCHER_CODE.trim()], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'StickBloxLauncher.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Simulate "Client Launch" detection
  useEffect(() => {
    let timer: any;
    if (launcherStep === 'checking') {
      // Fake "Looking for StickBlox..."
      timer = setTimeout(() => {
        setLauncherStep('launching');
      }, 2500);
    } else if (launcherStep === 'launching') {
      // Fake "Launching..." then join
      timer = setTimeout(() => {
        if (selectedServerId) {
            joinGame(selectedServerId);
        }
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [launcherStep, selectedServerId, joinGame]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-900 text-white p-4 font-sans relative">
      
      {/* Launcher Modal */}
      {launcherStep !== 'idle' && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-xl shadow-2xl border border-gray-600 max-w-md w-full overflow-hidden">
            <div className="bg-gray-900 p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="font-bold text-lg">StickBlox Launcher</h3>
              <button 
                onClick={() => setLauncherStep('idle')}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="p-8 flex flex-col items-center text-center">
              {launcherStep === 'checking' ? (
                <>
                  <div className="w-16 h-16 border-4 border-gray-600 border-t-blue-500 rounded-full animate-spin mb-6"></div>
                  <h2 className="text-xl font-bold mb-2">Waiting for Client...</h2>
                  <p className="text-gray-400 text-sm mb-6">
                    Please run <b>StickBloxLauncher.py</b> to initialize the hacked client.
                  </p>
                  
                  <button 
                    onClick={downloadLauncher}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-bold text-sm transition border border-gray-500 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Download Launcher
                  </button>
                </>
              ) : (
                <>
                   <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-3xl mb-6 shadow-lg shadow-green-500/50">
                     💻
                   </div>
                   <h2 className="text-xl font-bold mb-2">Hacked Client Detected!</h2>
                   <p className="text-gray-400 text-sm">
                     Injecting into game world...
                   </p>
                </>
              )}
            </div>
            
            <div className="bg-gray-900 p-3 text-center">
              <p className="text-xs text-gray-500">
                Warning: Use strictly for educational hacking purposes.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-3xl bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
        {/* Header */}
        <div className="bg-gray-900 p-6 flex justify-between items-center border-b border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
            <h1 className="text-2xl font-bold tracking-tight">StickBlox</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-gray-400 uppercase font-bold">Player</p>
              <p className="font-bold text-blue-400">{user?.username}</p>
            </div>
            <button 
              onClick={logout}
              className="px-4 py-2 text-xs font-bold bg-red-600 hover:bg-red-700 rounded transition uppercase tracking-wider"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Server List */}
        <div className="p-6">
          <h2 className="text-lg font-bold mb-4 text-gray-300 uppercase tracking-wider">Available Servers</h2>
          <div className="grid gap-3">
            {servers.map(server => (
              <div key={server.id} className="bg-gray-700/50 p-4 rounded-lg flex justify-between items-center hover:bg-gray-700 transition border border-gray-600 group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    🎮
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white group-hover:text-blue-300 transition">{server.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase">
                      <span className={`w-2 h-2 rounded-full ${server.players >= server.max ? 'bg-red-500' : 'bg-green-500'}`}></span>
                      {server.players} / {server.max} Online
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handlePlayClick(server.id)}
                  className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-lg font-bold transition shadow-lg transform active:scale-95 border-b-4 border-green-800 hover:border-green-700 active:border-t-4 active:border-b-0"
                >
                  PLAY
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900 p-4 text-center text-xs text-gray-600 border-t border-gray-800">
          StickBlox v1.2.4 • Connected to US-East
        </div>
      </div>
    </div>
  );
};
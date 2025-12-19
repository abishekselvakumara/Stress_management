import React, { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, addDoc, query, where, onSnapshot } from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";

const PeertoPeer = () => {
  const [roomCode, setRoomCode] = useState("");
  const [tempName, setTempName] = useState("");
  const [joined, setJoined] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const generateRoomCode = () => {
    const code = uuidv4().slice(0, 6).toUpperCase();
    setRoomCode(code);
    alert(`Room created! Share this code: ${code}`);
  };

  const joinRoom = (e) => {
    e.preventDefault();
    if (roomCode && tempName) {
      setJoined(true);
    }
  };

  const sendMessage = async () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage === "") return;
    
    console.log("Sending message:", trimmedMessage); // Debug log
    
    try {
      await addDoc(collection(db, "chats"), {
        roomCode,
        sender: tempName,
        message: trimmedMessage,
        time: new Date(),
      });
      console.log("Message sent successfully, clearing input"); // Debug log
      setMessage(""); // This should clear the input field
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    if (roomCode) {
      const q = query(collection(db, "chats"), where("roomCode", "==", roomCode));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        setMessages(snapshot.docs.map((doc) => doc.data()));
      });
      return () => unsubscribe();
    }
  }, [roomCode]);

  return (
    <div className="flex items-center justify-center p-6 bg-gray-900 min-h-screen">
      {!joined ? (
        <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700 w-full max-w-md">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Namma Chat</h2>
            <p className="text-gray-400">Create or join a chat room</p>
          </div>
          
          <button
            onClick={generateRoomCode}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md mb-6 w-full font-medium transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Create Room
          </button>

          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-gray-700"></div>
            <span className="px-3 text-gray-500 text-sm">OR</span>
            <div className="flex-1 border-t border-gray-700"></div>
          </div>

          <form onSubmit={joinRoom} className="flex flex-col gap-4">
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Room Code
              </label>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="bg-gray-700 border border-gray-600 rounded-md px-4 py-3 text-white placeholder-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Display Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="bg-gray-700 border border-gray-600 rounded-md px-4 py-3 text-white placeholder-gray-500 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            
            <button
              type="submit"
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200 mt-2"
            >
              Join Room
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-gray-800 w-full max-w-2xl h-[600px] rounded-xl shadow-2xl border border-gray-700 flex flex-col">
          {/* Header */}
          <div className="bg-gray-900 px-6 py-4 border-b border-gray-700 rounded-t-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <h2 className="text-white font-semibold text-lg">Room: {roomCode}</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">{tempName}</span>
                <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {tempName.charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-800">
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <div key={index} className="flex gap-3 hover:bg-gray-750 p-2 rounded-lg transition-colors duration-150">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                        {msg.sender.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-white font-medium">{msg.sender}</span>
                        <span className="text-gray-400 text-xs">
                          {msg.time?.toDate?.().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-gray-300 break-words">{msg.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Input Area - FIXED: Make sure the input is properly controlled */}
          <div className="p-4 border-t border-gray-700 bg-gray-750 rounded-b-xl">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder={`Message #${roomCode}`}
                value={message} // This should update when setMessage("") is called
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-lg px-4 py-3 flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PeertoPeer;
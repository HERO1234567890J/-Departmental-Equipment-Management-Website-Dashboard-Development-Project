"use client";
import React, { useState } from 'react';

export default function NotificationSystem() {
  const [toasts, setToasts] = useState([]);
  
  const toastDetails = {
    timer: 5000,
    success: {
      icon: "fa-circle-check",
      text: "Acceptation: The request was successfully accepted",
    },
    error: {
      icon: "fa-circle-xmark",
      text: "Ignorance: The request was successfully ignored.",
    },
  };

  const removeToast = (id) => {
    setToasts(prev => prev.map(toast => 
      toast.id === id ? { ...toast, hide: true } : toast
    ));
    
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 500);
  };
  
  const createToast = (type) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, hide: false }]);
    
    setTimeout(() => {
      removeToast(id);
    }, toastDetails.timer);
  };
  
  return (
    <div className="notification-container">
      <ul className="notifications">
        {toasts.map(toast => (
          <li key={toast.id} className={`toast ${toast.type} ${toast.hide ? 'hide' : ''}`}>
            <div className="column">
              <i className={`fa-solid ${toastDetails[toast.type].icon}`}></i>
              <span>{toastDetails[toast.type].text}</span>
            </div>
            <i 
              className="fa-solid fa-xmark" 
              onClick={() => removeToast(toast.id)}
            ></i>
          </li>
        ))}
      </ul>
      
    </div>
  );
}
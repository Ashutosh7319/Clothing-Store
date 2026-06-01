import React, { useState, useEffect } from 'react';

const Loader = () => {
  const [visible, setVisible] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Hide the loader after 2.5s and complete clean transition
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2500);

    const renderTimer = setTimeout(() => {
      setShouldRender(false);
    }, 3300); // Allow time for CSS transition opacity to complete

    return () => {
      clearTimeout(timer);
      clearTimeout(renderTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className={`loader ${visible ? '' : 'hide'}`}>
      <div className="loader-content">
        <h1>V.</h1>
        <div className="loader-ring"></div>
        <p>Loading Experience...</p>
      </div>
    </div>
  );
};

export default Loader;

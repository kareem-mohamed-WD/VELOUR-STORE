import { useEffect, useState } from "react";

function Intro() {
  const [show, setShow] = useState(
    () => !sessionStorage.getItem("velour-intro"),
  );

  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("velour-intro", "true");
    }, 3200);

    return () => clearTimeout(timer);
  }, [show]);

  if (!show) return null;

  return (
    <div className="intro-screen">
      <div className="intro-content">
        <span className="intro-line"></span>

        <h1 className="intro-logo">VELOUR</h1>

        <p className="intro-tagline">ELEVATE YOUR EVERYDAY</p>
        <p className="intro-tagline2">EGYPT</p>

        <span className="intro-bottom-line"></span>
      </div>
    </div>
  );
}

export default Intro;

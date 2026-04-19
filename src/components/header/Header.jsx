import React from "react";
import "../header/header.scss";

const Header = () => {
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">Training Dashboard</div>

        <nav className="nav">
          <span onClick={() => handleScroll("summary")}>Summary</span>
          <span onClick={() => handleScroll("charts")}>Charts</span>
          <span onClick={() => handleScroll("table")}>Sessions</span>
          <span onClick={() => handleScroll("daily")}>Daily</span>
        </nav>
      </div>

      <div className="profile">
        <span className="avatar">J</span>
        <span className="name">Jay</span>
      </div>
    </header>
  );
};


export default Header;
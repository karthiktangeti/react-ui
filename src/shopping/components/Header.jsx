import React from "react";

const Header = () => {
  return (
    <div className="headerSection">
      <div className="left">
        <h2>Shooping mall</h2>
      </div>
      <div className="center">
        <ul>
          <li>Women</li>
          <li>Men</li>
          <li>Children</li>
          <li>Beauty</li>
        </ul>
      </div>
      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>
      <div className="right">
        <div className="signin">Signin/Signup</div>
        <div className="cart">cart</div>
      </div>
    </div>
  );
};

export default Header;

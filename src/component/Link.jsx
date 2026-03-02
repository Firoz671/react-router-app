import React from "react";

const Link = ({ navLink }) => {
  return (
    <li>
      <a className="hover:bg-amber-400 " href={navLink.path}>
        {navLink.title}
      </a>
    </li>
  );
};

export default Link;

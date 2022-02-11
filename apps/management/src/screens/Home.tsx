import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <ul>
      <li>
        <Link to="/safe/">Create Safe</Link>
      </li>
      <li>
        <Link to="/create/">Create Common Good</Link>
      </li>
      <li>
        <Link to="/commons/">Commons</Link>
      </li>
    </ul>
  );
};

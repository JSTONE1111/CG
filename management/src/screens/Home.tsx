import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <>
      <ul>
        <li>
          <Link to="/safe/">Safe Creation</Link>
        </li>
        <li>
          <Link to="/cg/">Common Good Creation</Link>
        </li>
        <li>
          <Link to="/subgraph-commons/">Common on Subgraph</Link>
        </li>
      </ul>
    </>
  );
};

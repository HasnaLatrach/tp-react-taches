import React, { useState, useEffect } from 'react';
function Carte({ titre, children }) {
  return <section className="carte"><h2>{titre}</h2>{children}</section>;
}
export default Carte;

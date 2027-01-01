import React, { useState, useEffect } from 'react';
function Pied({ auteur }) {
  return <footer className="pied">{auteur} - {new Date().getFullYear()}</footer>;
}
export default Pied;

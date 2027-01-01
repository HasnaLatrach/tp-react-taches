import React, { useState, useEffect } from 'react';
function Statistiques({ taches }) {
  const total = taches.length;
  const finies = taches.filter(t => t.terminee).length;
  return <div className="stats"><p>Total : {total}</p><p className="terminees">Terminées : {finies}</p><p>Restantes : {total - finies}</p></div>;
}
export default Statistiques;

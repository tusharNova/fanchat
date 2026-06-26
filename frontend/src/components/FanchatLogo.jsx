import React from "react";

const FanchatLogo = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: "drop-shadow(0 2px 6px rgba(217, 119, 6, 0.35))", flexShrink: 0 }}
  >
    <defs>
      <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE082" />
        <stop offset="30%" stopColor="#F59E0B" />
        <stop offset="70%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
      <linearGradient id="foamGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F5F5F5" />
      </linearGradient>
    </defs>
    {/* Mug Handle */}
    <path d="M66 42 H76 A6 6 0 0 1 82 48 V58 A6 6 0 0 1 76 64 H66" fill="none" stroke="url(#goldGradient)" strokeWidth="6" strokeLinecap="round" />
    {/* Mug / Chat Bubble Body */}
    <path d="M24 28 H66 C70.4 28 74 31.6 74 36 V70 C74 74.4 70.4 78 66 78 H36 L20 90 V36 C20 31.6 23.6 28 24 28 Z" fill="url(#goldGradient)" stroke="url(#goldGradient)" strokeWidth="2" strokeLinejoin="round" />
    {/* Inside Chat Lines */}
    <line x1="32" y1="46" x2="58" y2="46" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.95" />
    <line x1="32" y1="58" x2="62" y2="58" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.95" />
    {/* Beer Foam on Top */}
    <path d="M28 28 C28 22 34 20 38 24 C41 21 48 18 52 24 C55 21 62 20 64 28 Z" fill="url(#foamGradient)" stroke="url(#goldGradient)" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Bubbles on Top */}
    <circle cx="34" cy="14" r="3.5" fill="url(#goldGradient)" />
    <circle cx="50" cy="11" r="4.5" fill="url(#goldGradient)" />
    <circle cx="62" cy="16" r="3" fill="url(#goldGradient)" />
  </svg>
);

export default FanchatLogo;

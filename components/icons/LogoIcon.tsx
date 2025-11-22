
import React from 'react';

const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 200 50"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
  >
    <path d="M12.9,2.8h7.9v44.4h-7.9V2.8z" />
    <path d="M33.4,47.2h-8.8L35.8,2.8h8.8L33.4,47.2z M35.4,41.6l-6.8-33.1h0.2l6.6,33.1H35.4z" />
    <path d="M49.8,2.8h7.9v44.4h-7.9V2.8z" />
    <path d="M72.2,2.8h7.9v44.4h-7.9V2.8z" />
    <path d="M96.7,2.8h8.8l-11.2,44.4h-8.8L96.7,2.8z M96.9,8.4L89,41.6h-0.2l7.9-33.1H96.9z" />
    <path d="M112.5,2.8h7.9v44.4h-7.9V2.8z" />
    <path d="M136.6,27.2c0-8-5-13.4-13.1-13.4s-13.1,5.3-13.1,13.4c0,8,5,13.4,13.1,13.4S136.6,35.2,136.6,27.2z M128.8,27.2c0-4.1-2.5-7.8-5.3-7.8s-5.3,3.7-5.3,7.8s2.5,7.8,5.3,7.8S128.8,31.3,128.8,27.2z" />
    <path d="M152.9,14.3h7.8v32.9h-7.8V14.3z" />
    <path d="M178.5,19.9l-4.5-5.6h8.7v32.9h-7.8V25.2l4.5,5.6h-8.7V14.3h7.8V19.9z" />
    <path d="M200,2.8v44.4h-7.8V8.4h-4.3v-5.6H200z" />
  </svg>
);

export default LogoIcon;

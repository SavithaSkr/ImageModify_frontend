import React from "react";
import { googleLoginRedirect } from "../utils/api";

const GoogleButton = ({ text = "Continue with Google" }) => {
  return (
    <button
      type="button"
      onClick={googleLoginRedirect}
      className="flex items-center justify-center w-full px-4 py-2 text-gray-700 transition-colors border border-gray-300 rounded-md hover:bg-gray-50"
    >
      <svg className="w-5 h-5 mr-2" viewBox="0 0 533.5 544.3">
        <path
          fill="#4285f4"
          d="M533.5 278.4c0-17.5-1.4-35.1-4.3-52.1H272v98.7h146.9c-6.3 33.4-25 61.6-52.9 80.7l85.2 66.3c50.2-46.3 79.3-114.4 79.3-193.6z"
        />
        <path
          fill="#34a853"
          d="M272 544.3c70 0 128.7-23.2 171.6-63.2l-85.2-66.3c-23.5 15.8-53.8 25.3-86.4 25.3-66.4 0-122.7-44.7-142.8-104.5l-87.2 67.5c41.3 81.5 125.5 141.2 230 141.2z"
        />
        <path
          fill="#fbbc04"
          d="M129.2 335.6c-9.6-28.2-9.6-58.1 0-86.4l-87.2-67.5c-39.4 78.6-39.4 171.9 0 250.5l87.2-67.5z"
        />
        <path
          fill="#ea4335"
          d="M272 107.7c35.9-0.6 70.2 13 96.9 37.7l72.3-72.3C389.8 24.4 333.5 0 272 0 167.4 0 83.2 59.7 41.9 141.2l87.3 67.5c20.1-59.9 76.5-104.7 142.8-104.7z"
        />
      </svg>
      <span>{text}</span>
    </button>
  );
};

export default GoogleButton;

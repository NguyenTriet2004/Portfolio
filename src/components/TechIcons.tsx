import React from "react";

interface IconProps {
  className?: string;
}

export const HTML5Icon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#E34F26]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.437L1.5 0zm7.043 9.45l-.254-2.87h11.412l-.256-2.87H5.53l.76 8.61h7.796l-.253 2.87-2.833.77-2.834-.77-.183-2.05H5.16l.36 4.1 6.48 1.77 6.48-1.77.712-8.08H8.543z"/>
  </svg>
);

export const CSS3Icon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#1572B6]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.437L1.5 0zm7.043 9.45l-.254-2.87h11.412l-.256-2.87H5.53l.76 8.61h7.796l-.253 2.87-2.833.77-2.834-.77-.183-2.05H5.16l.36 4.1 6.48 1.77 6.48-1.77.712-8.08H8.543z"/>
  </svg>
);

export const JavaScriptIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <div className={`${className} bg-[#F7DF1E] text-black font-bold flex items-center justify-center rounded text-lg select-none font-mono`}>
    JS
  </div>
);

export const ReactIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className={`${className} stroke-[#61DAFB] fill-none stroke-[1.2]`} xmlns="http://www.w3.org/2000/svg">
    <circle r="2.05" fill="#61DAFB"/>
    <g>
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

export const TailwindIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#06B6D4]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 6.036c-2.286 0-3.429 1.144-3.429 3.432 0 2.286 1.143 3.429 3.429 3.429 2.286 0 3.429-1.143 3.429-3.429 0-2.288-1.143-3.432-3.429-3.432zm-6.857 6.86c-2.286 0-3.429 1.142-3.429 3.428 0 2.286 1.143 3.429 3.429 3.429 2.286 0 3.429-1.143 3.429-3.429 0-2.286-1.143-3.428-3.429-3.428z"/>
    <path d="M18.857 2.18c-2.286 0-3.429 1.143-3.429 3.43 0 2.285 1.143 3.428 3.429 3.428 2.286 0 3.429-1.143 3.429-3.429 0-2.286-1.143-3.429-3.429-3.429zm-6.857 6.858c-2.286 0-3.429 1.142-3.429 3.428 0 2.286 1.143 3.429 3.429 3.429 2.286 0 3.429-1.143 3.429-3.429 0-2.286-1.143-3.428-3.429-3.428z"/>
  </svg>
);

export const NodeIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#339933]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L24 6.928v10.144L12 24L0 17.072V6.928L12 0zm1.2 5.503l-4.11 2.373v4.747l4.11-2.373V5.503zm-2.4 12.994l4.11-2.373v-4.747l-4.11 2.373v4.747z"/>
  </svg>
);

export const ExpressIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <div className={`${className} bg-neutral-800 text-white border border-neutral-700 font-extrabold flex items-center justify-center rounded text-[10px] select-none font-sans uppercase tracking-tight`}>
    Express
  </div>
);

export const MongoDBIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#47A248]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C12 0 6 7 6 12C6 17 12 24 12 24C12 24 18 17 18 12C18 7 12 0 12 0zm0 4c1 2 2.5 4.5 2.5 8c0 3.5-1.5 6-2.5 8C11 18 9.5 15.5 9.5 12C9.5 8.5 11 6 12 4z"/>
  </svg>
);

export const RESTIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <div className={`${className} bg-zinc-800 text-teal-400 border border-teal-500/20 font-bold flex flex-col items-center justify-center rounded text-[10px] select-none font-mono uppercase leading-tight`}>
    <span>REST</span>
    <span className="text-[8px] text-zinc-400">API</span>
  </div>
);

export const SocketIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-white`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.905 13.905l-5.71 5.71a.95.95 0 01-1.344-1.343l5.71-5.71a.95.95 0 011.344 1.343zm1.143-6.143A3.81 3.81 0 1111.238 11.5a3.81 3.81 0 013.81-3.738z"/>
  </svg>
);

export const GitIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#F05032]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M23.193 11.432L12.568.81a1.59 1.59 0 0 0-2.253 0L7.957 3.167l2.81 2.81a1.59 1.59 0 0 1 2.235 2.235l2.844 2.843a1.59 1.59 0 0 1 2.193 2.193l2.863 2.854a1.59 1.59 0 0 0 .291-1.67zM10.875 6.096L8.065 3.287l-6.87 6.87a1.59 1.59 0 0 0 0 2.253l10.627 10.626a1.59 1.59 0 0 0 2.253 0l2.583-2.583-2.853-2.853a1.59 1.59 0 0 1-2.235-2.235l-2.843-2.844A1.59 1.59 0 0 1 6.095 10.88v-.009a1.59 1.59 0 0 1 2.235 2.235l2.843 2.844a1.59 1.59 0 0 1-.3-.854V6.1zm.009 3.167V6.1a1.59 1.59 0 0 1-.009 3.163z"/>
  </svg>
);

export const GitHubIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-white`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

export const VSCodeIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#007ACC]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M23.909 6.27a1.008 1.008 0 0 0-.414-.658L18.425.82a1 1 0 0 0-1.033-.069L7.545 5.216 2.658 1.551a1.008 1.008 0 0 0-1.258.077L.203 2.756a1.01 1.01 0 0 0-.103 1.354l6.092 8.016-6.094 8.016a1.011 1.011 0 0 0 .103 1.354l1.197 1.128a1.008 1.008 0 0 0 1.258.077l4.887-3.665 9.847 4.464a1 1 0 0 0 1.033-.069l5.07-4.792a1.008 1.008 0 0 0 .414-.658V7.593a1.008 1.008 0 0 0-.102-1.323zM18 17.5l-4.75-3.5L18 10.5v7zm-5.75-3.5l-2.25 2L10 12l2.25-2 2.25 2-2.25 2z"/>
  </svg>
);

export const PostmanIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#FF6C37]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.114 8.525c.319.336.51.782.51 1.272 0 .4-.127.769-.344 1.07l-3.328 4.293a.952.952 0 0 1-.741.378c-.286 0-.547-.127-.723-.33l-2.18-2.505a.952.952 0 0 1-.035-1.238c.176-.226.46-.374.779-.374.254 0 .486.096.666.257l1.503 1.731 2.653-3.419c.174-.225.45-.373.764-.373.176 0 .341.047.486.138z"/>
  </svg>
);

export const FigmaIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className}`} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C9.25 0 7 2.25 7 5c0 1.25.5 2.41 1.25 3.25C7.5 9.09 7 10.25 7 11.5c0 2.75 2.25 5 5 5 1.25 0 2.41-.5 3.25-1.25.75.75 1.75 1.25 2.75 1.25c2.75 0 5-2.25 5-5s-2.25-5-5-5c-1 0-2 .5-2.75 1.25C14.41 2.25 13.25 0 12 0z" fill="#0acf83"/>
    <circle cx="9.5" cy="5.5" r="2.5" fill="#f24e1e"/>
    <circle cx="14.5" cy="5.5" r="2.5" fill="#ff7262"/>
    <circle cx="14.5" cy="11.5" r="2.5" fill="#1abc9c"/>
    <path d="M12 19c-2.75 0-5-2.25-5-5h5v5z" fill="#1abc9c"/>
    <circle cx="9.5" cy="11.5" r="2.5" fill="#a259ff"/>
  </svg>
);

export const DockerIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#2496ED]`} xmlns="http://www.w3.org/2000/svg">
    <path d="M13.983 11.078h2.119c.102 0 .186-.084.186-.186V9.004c0-.102-.084-.186-.186-.186h-2.119c-.102 0-.186.084-.186.186v1.888c0 .102.084.186.186.186zm-2.916-2.26h2.119c.102 0 .185-.084.185-.186V6.743c0-.102-.084-.186-.185-.186H11.067c-.102 0-.186.084-.186.186v1.889c0 .102.084.186.186.186zm-2.91 2.26h2.119c.102 0 .185-.084.185-.186V9.004c0-.102-.084-.186-.185-.186H8.157c-.102 0-.186.084-.186.186v1.888c0 .102.084.186.186.186zm-2.911 0h2.119c.102 0 .185-.084.185-.186V9.004c0-.102-.084-.186-.185-.186H5.246c-.102 0-.186.084-.186.186v1.888c0 .102.084.186.186.186zm-2.911 0h2.119c.102 0 .185-.084.185-.186V9.004c0-.102-.084-.186-.185-.186H2.335c-.102 0-.186.084-.186.186v1.888c0 .102.084.186.186.186zm3.33-2.613H8.3a.186.186 0 0 0-.186.186v1.888c0 .102.084.186.186.186h2.119c.102 0 .186-.084.186-.186V6.743c0-.102-.084-.186-.186-.186h-2.119zM22.347 8.07c-.14-.18-.38-.28-.63-.28-.53 0-.96.43-.96.96v4.61s-.31-.13-.6-.13c-1.37 0-2.48 1.11-2.48 2.48 0 .54.18 1.05.51 1.48h-12.8c-.37-.82-.76-1.57-1.16-2.22-.51-.83-.98-1.5-1.42-2.01-.19-.21-.44-.33-.71-.33-.53 0-.96.43-.96.96v.91c0 3.01 2.15 5.51 5 6.02-.01.12-.01.24-.01.37h15V13.84c1.19-.23 2.1-1.28 2.1-2.54 0-1.1-.69-2.07-1.68-2.43c-.45.98-1.12 1.83-1.95 2.51l.75-5.31z"/>
  </svg>
);

export const AILogo: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
  <div className={`${className} bg-gradient-to-tr from-violet-600 to-indigo-500 text-white font-extrabold flex flex-col items-center justify-center rounded shadow-inner leading-none`}>
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white animate-pulse" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 22h20L12 2zm0 4l6.5 13h-13L12 6z"/>
    </svg>
    <span className="text-[8px] font-sans font-extrabold tracking-widest mt-0.5 uppercase">AI</span>
  </div>
);

export const TechIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  switch (name.toUpperCase()) {
    case "HTML5":
      return <HTML5Icon className={className} />;
    case "CSS3":
      return <CSS3Icon className={className} />;
    case "JAVASCRIPT":
    case "JS":
      return <JavaScriptIcon className={className} />;
    case "REACT":
      return <ReactIcon className={className} />;
    case "TAILWIND":
    case "TAILWIND CSS":
      return <TailwindIcon className={className} />;
    case "NODE":
    case "NODE.JS":
      return <NodeIcon className={className} />;
    case "EXPRESS":
    case "EXPRESS.JS":
      return <ExpressIcon className={className} />;
    case "MONGODB":
      return <MongoDBIcon className={className} />;
    case "REST":
    case "REST API":
      return <RESTIcon className={className} />;
    case "SOCKET":
    case "SOCKET.IO":
      return <SocketIcon className={className} />;
    case "GIT":
      return <GitIcon className={className} />;
    case "GITHUB":
      return <GitHubIcon className={className} />;
    case "VSCODE":
    case "VS CODE":
      return <VSCodeIcon className={className} />;
    case "POSTMAN":
      return <PostmanIcon className={className} />;
    case "FIGMA":
      return <FigmaIcon className={className} />;
    case "DOCKER":
      return <DockerIcon className={className} />;
    case "AI":
    case "AI TOOLS":
      return <AILogo className={className} />;
    default:
      return (
        <div className={`${className} bg-neutral-700 text-neutral-200 flex items-center justify-center rounded text-xs select-none font-sans font-semibold p-1`}>
          {name}
        </div>
      );
  }
};

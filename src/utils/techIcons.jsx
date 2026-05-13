import React from "react";
import * as SiIcons from "react-icons/si";
import * as FaIcons from "react-icons/fa";

// Icon mapping function with safe fallbacks
export const getTechIcon = (iconName, size = 32) => {
  const iconProps = { size, className: "text-white" };
  
  // Safe icon getter with fallback
  const getIcon = (iconComponent) => {
    try {
      if (iconComponent) {
        return React.createElement(iconComponent, iconProps);
      }
    } catch (error) {
      console.warn(`Icon not found: ${iconName}`);
    }
    return null;
  };

  const iconMap = {
    Java: getIcon(SiIcons.SiJava),
    C: getIcon(SiIcons.SiC),
    Python: getIcon(SiIcons.SiPython),
    JavaScript: getIcon(SiIcons.SiJavascript),
    PHP: getIcon(SiIcons.SiPhp),
    R: getIcon(SiIcons.SiR),
    Solidity: getIcon(SiIcons.SiSolidity),
    HTML5: getIcon(SiIcons.SiHtml5),
    CSS3: getIcon(SiIcons.SiCss3),
    React: getIcon(SiIcons.SiReact),
    ReactRouter: getIcon(SiIcons.SiReact),
    Remix: getIcon(SiIcons.SiRemixrun),
    Bootstrap: getIcon(SiIcons.SiBootstrap),
    Flutter: getIcon(SiIcons.SiFlutter),
    Spring: getIcon(SiIcons.SiSpring),
    SpringBoot: getIcon(SiIcons.SiSpring),
    Vite: getIcon(SiIcons.SiVite),
    MySQL: getIcon(SiIcons.SiMysql),
    PostgreSQL: getIcon(SiIcons.SiPostgresql),
    SQLite: getIcon(FaIcons.FaDatabase),
    Firebase: getIcon(SiIcons.SiFirebase),
    Supabase: getIcon(SiIcons.SiSupabase),
    Git: getIcon(SiIcons.SiGit),
    GitHub: getIcon(SiIcons.SiGithub),
    GitHubActions: getIcon(SiIcons.SiGithubactions),
    AWS: getIcon(SiIcons.SiAmazonaws),
    Vercel: getIcon(SiIcons.SiVercel),
    Jira: getIcon(SiIcons.SiJira),
    Apache: getIcon(SiIcons.SiApache),
    Maven: getIcon(SiIcons.SiMaven),
    JWT: getIcon(FaIcons.FaLock),
    Web3: getIcon(SiIcons.SiWeb3Dotjs),
    Figma: getIcon(SiIcons.SiFigma),
    Canva: getIcon(SiIcons.SiCanva),
    Cisco: getIcon(SiIcons.SiCisco),
  };

  const icon = iconMap[iconName];
  
  // Fallback to first letter if icon not found
  if (!icon) {
    return (
      <div 
        className="text-white font-bold flex items-center justify-center" 
        style={{ fontSize: `${size * 0.6}px` }}
      >
        {iconName?.[0] || "?"}
      </div>
    );
  }

  return icon;
};

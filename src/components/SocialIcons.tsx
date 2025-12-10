
import React from 'react';
import { Github, Mail, Facebook } from 'lucide-react';

export const GoogleIcon = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide">
      <circle cx="12" cy="12" r="10" />
      <path d="M17.2 12c0-.4-.1-.8-.3-1.2H12v2.4h3c-.2.8-.7 1.4-1.5 1.8v1.5h2.2c1.3-1.2 2-3 2-5.5z" />
      <path d="M12 18c1.9 0 3.5-.6 4.6-1.8l-2.2-1.7c-.6.4-1.4.6-2.4.6-1.8 0-3.4-1.2-3.9-2.9H6v1.8C7.1 16.3 9.4 18 12 18z" />
      <path d="M8.1 12.2c-.1-.4-.2-.8-.2-1.2s.1-.8.2-1.2V8H6c-.5.9-.7 1.9-.7 3s.2 2.1.7 3l2.1-1.8z" />
      <path d="M12 8.6c1 0 1.9.3 2.6 1l1.9-1.9C15.5 6.7 13.9 6 12 6c-2.6 0-4.9 1.7-6 4l2.1 1.8c.5-1.7 2.1-3.2 3.9-3.2z" />
    </svg>
  );
};

export const FacebookIcon = Facebook;
export const TwitterIcon = Github; // Using Github as a replacement for Twitter since Twitter icon isn't available

// Default export of the social icons
const SocialIcons = {
  GoogleIcon,
  FacebookIcon,
  TwitterIcon
};

export default SocialIcons;

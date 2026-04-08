import { Layers3, Flame, CodeXml, Globe } from "lucide-react";

export default function IntroAnimation() {
  return (
    <div className="intro-animation-wrapper">
      <div className="intro-bg-glow"></div>
      
      <div className="content-container">
        {/* আইকনগুলো ভিডিওর মতো শার্প ড্রপ হবে */}
        <div className="intro-icons-top">
          <CodeXml size={35} className="intro-icon" style={{ animationDelay: '0.1s' }} />
          <Layers3 size={35} className="intro-icon" style={{ animationDelay: '0.2s' }} />
          <Flame size={35} className="intro-icon" style={{ animationDelay: '0.3s' }} />
        </div>

        <div className="intro-center">
          <div className="loading-line-wrapper">
            <div className="loading-line" />
          </div>
          
          <div className="text-welcome">WELCOME TO MY</div>
          <div className="text-portfolio">PORTFOLIO WEBSITE</div>
        </div>

        {/* নিচের লিংকে আইকন যোগ করা হয়েছে */}
        <div className="intro-link-wrapper">
          <div className="intro-link-box">
             <Globe size={14} className="link-icon" /> riyazul.dev
          </div>
        </div>
      </div>
    </div>
  );
}
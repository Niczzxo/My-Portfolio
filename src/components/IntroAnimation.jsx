import { Layers3, Flame, CodeXml, Globe } from "lucide-react";

export default function IntroAnimation() {
  return (
    <div className="intro-animation-wrapper">
      <div className="intro-bg-glow"></div>
      
      <div className="content-container">
        {/* আইকনগুলো ভিডিওর মতো ড্রপ হবে */}
        <div className="intro-icons-top">
          <CodeXml size={35} className="intro-icon" style={{ animationDelay: '0.1s' }} />
          <Layers3 size={35} className="intro-icon" style={{ animationDelay: '0.2s' }} />
          <Flame size={35} className="intro-icon" style={{ animationDelay: '0.3s' }} />
        </div>

        <div className="intro-center">
          {/* ১. স্বাগতম টেক্সট */}
          <div className="text-welcome">WELCOME TO MY</div>
          
          {/* ২. পোর্টফোলিও টেক্সট (এক লাইনে থাকবে) */}
          <div className="text-portfolio">PORTFOLIO WEBSITE</div>

          {/* ৩. লোডিং লাইন এখন টেক্সটের নিচে */}
          <div className="loading-line-wrapper">
            <div className="loading-line" />
          </div>
        </div>

        {/* ৪. ওয়েবসাইট লিংক (টাইপিং ইফেক্টসহ) */}
        <div className="intro-link-wrapper">
          <div className="intro-link-box">
             <Globe size={14} className="link-icon" /> 
             <span className="typing-text">riyazul.dev</span>
          </div>
        </div>
      </div>
    </div>
  );
}
import { Layers3, Flame, CodeXml, Globe } from "lucide-react";

export default function IntroAnimation() {
  return (
    <div className="intro-animation-wrapper">
      <div className="intro-bg-glow"></div>
      
      <div className="content-container">
        {/* ৩টি আইকন একটার পর একটা আসবে */}
        <div className="intro-icons-top">
          <CodeXml size={35} className="intro-icon" style={{ animationDelay: '0.1s' }} />
          <Layers3 size={35} className="intro-icon" style={{ animationDelay: '0.2s' }} />
          <Flame size={35} className="intro-icon" style={{ animationDelay: '0.3s' }} />
        </div>

        <div className="intro-center">
          {/* টেক্সটগুলো বাম থেকে স্লাইড হয়ে আসবে */}
          <div className="text-welcome">WELCOME TO MY</div>
          <div className="text-portfolio">PORTFOLIO WEBSITE</div>
        </div>

        {/* লিংক এবং তার নিচে মিডিয়াম সাইজ লোডিং বার */}
        <div className="intro-bottom-section">
          <div className="intro-link-box">
             <Globe size={14} className="link-icon" /> 
             <span className="typing-text">riyazul.dev</span>
          </div>
          
          <div className="medium-loader-wrapper">
            <div className="medium-loader-line" />
          </div>
        </div>
        
      </div>
    </div>
  );
}
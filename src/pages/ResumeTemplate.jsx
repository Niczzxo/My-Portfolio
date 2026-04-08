import {
  Phone,
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
  Code
} from "lucide-react";

export default function ResumeTemplate({ data }) {
  return (
    <div className="clean-cv">

      <h2 className="cv-name">{data.name}</h2>
      <p className="cv-role">{data.role}</p>

      <hr />

      {/* CONTACT */}
      <div className="cv-section">
        <h4 className="section-title">
          <Mail size={16}/> Contact Information
        </h4>

        <div className="contact-grid">
          <div><Phone size={14}/> {data.phone}</div>
          <div><Mail size={14}/> {data.email}</div>
          <div><MapPin size={14}/> {data.location}</div>
        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="cv-section">
        <h4 className="section-title">
          <Briefcase size={16}/> Experience
        </h4>

        {data.experience.map((exp, i) => (
          <div key={i} className="cv-block">
            <div className="row">
              <strong>{exp.title}</strong>
              <span>{exp.year}</span>
            </div>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>

      {/* EDUCATION */}
      <div className="cv-section">
        <h4 className="section-title">
          <GraduationCap size={16}/> Education
        </h4>

        {data.education.map((edu, i) => (
          <div key={i} className="cv-block">
            <div className="row">
              <strong>{edu.title}</strong>
              <span>{edu.year}</span>
            </div>
            <p>{edu.description}</p>
          </div>
        ))}
      </div>

      {/* SKILLS */}
      <div className="cv-section">
        <h4 className="section-title">
          <Code size={16}/> Skills
        </h4>

        <div className="skills-grid">
          {data.skills.map((skill, i) => (
            <div key={i} className="skill-block">
              <strong>{skill.title || skill.name}</strong>
              {skill.desc && <p>{skill.desc}</p>}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

import React from "react";
import "./PageStyles.css";

function ApplicationService() {
  return (
    <div className="career-container">

      <h1>Candidate Support & Application Services</h1>
      <p>
        We are here to support you throughout your job application journey.
        Our services are designed to make your experience smooth and stress-free.
      </p>

      <h2>How We Help You</h2>
      <ul>
        <li>✔ Guidance on how to apply for jobs</li>
        <li>✔ Resume tips and best practices</li>
        <li>✔ Interview preparation support</li>
        <li>✔ Regular updates on application status</li>
      </ul>

      <h2>Resume Guidelines</h2>
      <div className="job-card">
        <p>• Keep your resume clear and short (1-2 pages)</p>
        <p>• Highlight your key skills and projects</p>
        <p>• Mention technologies like Java, React, etc.</p>
      </div>

      <h2>Interview Tips</h2>
      <div className="job-card">
        <p>• Be confident and clear in communication</p>
        <p>• Prepare core concepts (Java, React, APIs)</p>
        <p>• Give real project examples</p>
      </div>

      <h2>Frequently Asked Questions</h2>
      <div className="job-card">
        <p><b>Q: How can I apply?</b></p>
        <p>A: Go to Careers page and click Apply.</p>

        <p><b>Q: Will I get a response?</b></p>
        <p>A: Yes, shortlisted candidates will be contacted.</p>
      </div>

      <h2>Contact Support</h2>
      <p>
        📧 careers@yourcompany.com <br/>
        📞 +91 9876543210
      </p>

    </div>
  );
}

export default ApplicationService;
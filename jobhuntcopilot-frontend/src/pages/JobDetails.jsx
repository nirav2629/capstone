import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    // Mock single job (replace with API later)
    const mockJobs = [
      {
        _id: "1",
        title: "Frontend Developer",
        company: "TechNova",
        location: "Toronto, ON",
        salary: "$70,000 - $90,000",
        description:
          "Develop and maintain the front end of web applications using React and Bootstrap.",
        requirements: [
          "2+ years experience with React",
          "Strong HTML, CSS, and JavaScript skills",
          "Knowledge of responsive design",
        ],
      },
      {
        _id: "2",
        title: "Backend Engineer",
        company: "CodeWorks",
        location: "Waterloo, ON",
        salary: "$80,000 - $100,000",
        description:
          "Work with Node.js and Express to build scalable backend APIs.",
        requirements: [
          "3+ years experience with Node.js",
          "Experience with MongoDB and REST APIs",
        ],
      },
      {
        _id: "3",
        title: "Full Stack Developer",
        company: "Bloom Inc.",
        location: "Remote",
        salary: "$85,000 - $110,000",
        description:
          "Design and develop both frontend and backend components for web apps.",
        requirements: [
          "React + Node.js experience",
          "Understanding of database design",
        ],
      },
    ];

    const foundJob = mockJobs.find((j) => j._id === id);
    setJob(foundJob);
  }, [id]);

  if (!job) return <div className="text-center my-5">Loading...</div>;

  return (
    <div className="container my-5">
      <div className="card shadow-lg">
        <div className="card-body">
          <h2 className="card-title">{job.title}</h2>
          <h5 className="text-muted">{job.company}</h5>
          <p className="mb-1">
            <strong>Location:</strong> {job.location}
          </p>
          <p>
            <strong>Salary:</strong> {job.salary}
          </p>
          <p>{job.description}</p>
          <h6>Requirements:</h6>
          <ul>
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
          <Link to="/Jobs" className="btn btn-secondary mt-3">
            ← Back to Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const JobListing = () => {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        setJobs([
            {
                _id: "1",
                title: "Frontend Developer",
                company: "TechNova",
                location: "Toronto, ON",
                salary: "$70,000 - $90,000",
            },
            {
                _id: "2",
                title: "Backend Engineer",
                company: "CodeWorks",
                location: "Waterloo, ON",
                salary: "$80,000 - $100,000",
            },
            {
                _id: "3",
                title: "Full Stack Developer",
                company: "Bloom Inc.",
                location: "Remote",
                salary: "$85,000 - $110,000",
            },
        ]);
    }, []);

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">Job Listings</h2>
            <div className="row">
                {jobs.map((job) => (
                    <div className="col-md-4 mb-4" key={job._id}>
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">{job.title}</h5>
                                <h6 className="card-subtitle mb-2 text-muted">{job.company}</h6>
                                <p className="card-text">
                                    <strong>Location:</strong> {job.location} <br />
                                    <strong>Salary:</strong> {job.salary}
                                </p>
                                <Link
                                    to={`/JobDetails/${job._id}`}
                                    className="btn btn-primary w-100"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobListing;

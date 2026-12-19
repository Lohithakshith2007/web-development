import { useParams } from "react-router";

export default function AppDetails() {
  const applications = [
    {
      id: 101,
      company: "Google",
      role: "Frontend Developer",
      status: "Interview",
    },
    {
      id: 102,
      company: "Amazon",
      role: "Backend Developer",
      status: "Applied",
    },
    {
      id: 103,
      company: "Microsoft",
      role: "Full Stack Developer",
      status: "Selected",
    },
  ];
  const { id } = useParams();

  const application = applications.find((app) => app.id === Number(id));

  return (
    <>
      {application ? (
        <div>
        <h1>Application Details</h1>
      <p>Application ID: {application.id}</p>
      <p>Company: {application.company}</p>
      <p>Role: {application.role}</p>
      <p>Status: {application.status}</p>
        </div>
      ) : <p>Application not found</p>}
    </>
  );
}

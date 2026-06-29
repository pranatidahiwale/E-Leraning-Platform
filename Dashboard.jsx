import { Link } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const stats = [
    { label: "Enrolled Courses", value: "3"},
    { label: "Hours Learned", value: "24.5 hrs"},
    { label: "Certificates Earned", value: "1"}
  ];

  const recentCourses = [
    { title: "React Development", mentor: "John Smith", price: "₹999" },
    { title: "Java Programming", mentor: "David Miller", price: "₹799" },
    { title: "Python Basics", mentor: "Emma Watson", price: "₹699" }
  ];

  return (
    <div className="dashboard-container">
      <h2>Welcome Back, Learner!</h2>
      
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <span className="stat-icon">{stat.icon}</span>
            <div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-section">
        <h3>Trending Courses</h3>
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr><th>Course</th><th>Mentor</th><th>Price</th></tr>
            </thead>
            <tbody>
              {recentCourses.map((c, idx) => (
                <tr key={idx}><td>{c.title}</td><td>{c.mentor}</td><td>{c.price}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: "20px" }}>
          <Link to="/courses" className="cta-primary">View All Courses</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
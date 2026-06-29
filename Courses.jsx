import "../App.css";

function Courses() {
  
  const allCourses = [
    { id: 1, title: "React Development Masterclass", mentor: "John Smith", price: "₹999", rating: "4.8 ⭐", lessons: "24 Lessons" },
    { id: 2, title: "Java Programming Essentials", mentor: "David Miller", price: "₹799", rating: "4.5 ⭐", lessons: "32 Lessons" },
    { id: 3, title: "Python Basics to Advanced", mentor: "Emma Watson", price: "₹699", rating: "4.9 ⭐", lessons: "18 Lessons" },
    { id: 4, title: "Full Stack JavaScript Bootcamp", mentor: "Alex Carey", price: "₹899", rating: "4.7 ⭐", lessons: "40 Lessons" },
    { id: 5, title: "SQL & Database Mastery", mentor: "James Bond", price: "₹599", rating: "4.4 ⭐", lessons: "15 Lessons" },
    { id: 6, title: "UI/UX Design with Figma", mentor: "Robert Downey", price: "₹499", rating: "4.6 ⭐", lessons: "20 Lessons" }
  ];

  return (
    <div className="courses-page-container">
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2>Explore Our Professional Courses </h2>
        
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        {allCourses.map((course) => (
          <div key={course.id} className="feature-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'between' }}>
            <div style={{ fontSize: "40px", marginBottom: "15px" }}>💻</div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px", color: "var(--dark)" }}>{course.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '5px' }}>Mentor: {course.mentor}</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '15px' }}> {course.lessons} | {course.rating}</p>
            
            <div style={{ display: "flex", justifyContent: "between", alignItems: "center", marginTop: "auto", paddingTop: "15px", borderTop: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: "22px", fontWeight: "700", color: "var(--primary)" }}>{course.price}</span>
              <button className="register-btn" style={{ border: "none", cursor: "pointer", fontSize: "14px" }}>Buy Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
import React, { useState } from 'react';
import './main.css';

function RegistrationForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');
  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!age) {
      newErrors.age = "Age is required";
    } else if (isNaN(age) || age < 18) {
      newErrors.age = "Must be 18+";
    }

    if (!course) newErrors.course = "Please select a course";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setShowToast(true);

      setFirstName('');
      setLastName('');
      setEmail('');
      setAge('');
      setCourse('');

      setTimeout(() => setShowToast(false), 3500);
    }
  };

  const isButtonDisabled =
    !firstName || !lastName || !email || !age || !course;

  return (
    <div className="premium-form-container">

      {showToast && (
        <div className="toast">
          🎉 Registration Successful!
        </div>
      )}

      <form onSubmit={handleSubmit} className="premium-card">

        <h2 className="premium-title">Enroll in a Course</h2>

        {/* Floating label inputs */}
        <div className="input-group">
          <input
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <label>First Name</label>
          {errors.firstName && <p className="error">{errors.firstName}</p>}
        </div>

        <div className="input-group">
          <input
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <label>Last Name</label>
          {errors.lastName && <p className="error">{errors.lastName}</p>}
        </div>

        <div className="input-group">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email Address</label>
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="input-group">
          <input
            type="number"
            required
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <label>Age (18+)</label>
          {errors.age && <p className="error">{errors.age}</p>}
        </div>

        {/* Course Dropdown */}
        <div className="input-group">
          <select
            required
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">-- Select a Course --</option>
            <option value="web-dev">Web Development</option>
            <option value="data-science">Data Science</option>
            <option value="ui-ux">UI/UX Design</option>
            <option value="cybersecurity">Cybersecurity Fundamentals</option>
            <option value="cloud">Cloud Computing (AWS/GCP/Azure)</option>
            <option value="ai-ml">Artificial Intelligence & ML</option>
            <option value="mobile-dev">Mobile App Development</option>
            <option value="devops">DevOps Engineering</option>
            <option value="blockchain">Blockchain Development</option>
            <option value="content-writing">Content Writing</option>
            <option value="digital-marketing">Digital Marketing</option>
            <option value="graphics-design">Graphics Design</option>
            <option value="animation">Motion Graphics & Animation</option>
            <option value="product-management">Product Management</option>
            <option value="database">Database Administration</option>
          </select>
          <label className="select-label">Select Course</label>
          {errors.course && <p className="error">{errors.course}</p>}
        </div>

        <button disabled={isButtonDisabled}>Submit</button>

      </form>
    </div>
  );
}

export default RegistrationForm;

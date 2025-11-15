import React from "react";

const Props = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#1f2937] py-10 px-6 leading-relaxed">

      {/* Main Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1d4ed8] border-b-2 border-blue-400 pb-2 mb-8">
        React Props - Profile Card App
      </h1>

      {/* SECTION 1 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          1️⃣ What are Props?
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          <b>Props</b> (short for <i>Properties</i>) are used to <b>pass data</b> from parent to
          child components. They make React components <b>dynamic and reusable</b>.
        </div>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">💡 Key Points:</h3>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Props are <b>read-only</b>.</li>
          <li>Passed like <b>HTML attributes</b>.</li>
          <li>Access using <code className="bg-gray-100 px-1.5 py-0.5 rounded">props.name</code>.</li>
        </ul>

        <h3 className="text-xl font-semibold text-blue-700 mb-3 mt-5">
          🧩 Basic Example:
        </h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`function Welcome(props) {
  return <h2>Hello, {props.name}!</h2>;
}

function App() {
  return <Welcome name="Bhupendra" />;
}`}
        </pre>

      </section>

      {/* SECTION 2 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          2️⃣ Profile Card App Example
        </h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-6">
          Let's create a simple <b>Profile Card App</b> showing <b>name, age, and location</b>.
        </div>

        <h3 className="text-xl font-semibold text-blue-700 mb-3">📁 Folder Structure:</h3>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`src/
├── components/
│   └── ProfileCard.jsx
├── App.jsx
└── main.jsx`}
        </pre>

      </section>

      {/* SECTION 3 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          3️⃣ ProfileCard Component
        </h2>

        <p className="text-lg mb-4">
          This component receives <b>name</b>, <b>age</b>, and <b>location</b> as props.
        </p>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// src/components/ProfileCard.jsx
import React from 'react';

function ProfileCard(props) {
  return (
    <div style={{
      border: '1px solid #d1d5db',
      borderRadius: '12px',
      width: '250px',
      margin: '15px',
      padding: '15px',
      boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
      textAlign: 'center',
      backgroundColor: '#fff'
    }}>
      <img 
        src={props.image} 
        alt="profile"
        style={{
          width:'80px', 
          height:'80px', 
          borderRadius:'50%', 
          objectFit:'cover', 
          marginBottom:'10px'
        }} 
      />
      <h3>{props.name}</h3>
      <p>Age: {props.age}</p>
      <p>Location: {props.location}</p>
    </div>
  );
}

export default ProfileCard;`}
        </pre>

      </section>

      {/* SECTION 4 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">
          4️⃣ App Component
        </h2>

        <p className="text-lg mb-4">
          The <b>App</b> component passes props to multiple <code className="bg-gray-100 px-1.5 py-0.5 rounded">ProfileCard</code> components.
        </p>

        <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg overflow-x-auto">
{`// src/App.jsx
import React from 'react';
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div>
      <h1 style={{textAlign:'center', color:'#2563eb'}}>👥 Profile Card App</h1>

      <div style={{
        display:'flex',
        justifyContent:'center',
        flexWrap:'wrap',
        padding:'20px'
      }}>

        <ProfileCard 
          name="Bhupendra Singh" 
          age="22" 
          location="Uttar Pradesh, India"
          image="https://via.placeholder.com/80"
        />

        <ProfileCard 
          name="Aadi Sharma" 
          age="24" 
          location="Delhi, India"
          image="https://via.placeholder.com/80"
        />

        <ProfileCard 
          name="Riya Verma" 
          age="21" 
          location="Mumbai, India"
          image="https://via.placeholder.com/80"
        />
      </div>
    </div>
  );
}

export default App;`}
        </pre>

      </section>

      {/* SECTION 5 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">5️⃣ Output Preview</h2>

        <div className="bg-blue-100 p-4 border-l-4 border-blue-500 rounded mb-4">
          🖥️ You’ll see a title "Profile Card App" with multiple user cards showing  
          <b>Name, Age, and Location</b> — all passed via props.
        </div>

        <p className="text-lg font-semibold mb-2">Example Output:</p>

        <ul className="list-disc ml-6 text-lg space-y-1">
          <li>👤 Bhupendra Singh | Age: 22 | Uttar Pradesh, India</li>
          <li>👤 Aadi Sharma | Age: 24 | Delhi, India</li>
          <li>👤 Riya Verma | Age: 21 | Mumbai, India</li>
        </ul>

      </section>

      {/* SECTION 6 */}
      <section className="bg-white p-8 sm:p-10 my-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-blue-700 mb-3">6️⃣ Key Takeaways</h2>

        <ul className="list-disc ml-6 text-lg space-y-2">
          <li>Props make components reusable and dynamic.</li>
          <li>Passed like HTML attributes.</li>
          <li>They can hold any data type.</li>
          <li>Props are immutable (child cannot modify).</li>
        </ul>

      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>
          🧠 Created by <b>Bhupendra Singh</b> | React Props - Profile Card App Notes
        </p>
      </footer>

    </div>
  );
};

export default Props;

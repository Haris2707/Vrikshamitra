// import React from 'react'; 
// import './Landing.css'; 
// import { FaTree, FaTools, FaChartLine, FaUsers, FaSeedling } from 'react-icons/fa'; 
// import { useNavigate } from 'react-router-dom'; 
// import { motion } from 'framer-motion'; // Importing framer-motion

// const Landing = () => { 
//   const navigate = useNavigate();

//   const handleGetStarted = () => { 
//     const token = localStorage.getItem('token'); 
//     if (token) { 
//       navigate('/home'); 
//     } else { 
//       // Redirect to the login/signup page if the token is not present 
//       navigate('/loginsignup'); 
//     } 
//   };

//   return (
//     <motion.div
//       className='landing'
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 1 }}
//     >
//       <div className="landing__logo-section">
//         <motion.img
//           src='logo.jpeg'
//           alt="Logo"
//           className="landing__logo"
//           initial={{ scale: 0 }}
//           animate={{ scale: 1 }}
//           transition={{ duration: 0.5 }}
//         />
//         <motion.div
//           className="landing__brand-name"
//           initial={{ y: -50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.7 }}
//         >
//           Vrikshamitra
//         </motion.div>
//       </div>

//       <motion.div
//         className="landing__info-section"
//         initial={{ scale: 0.8 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 0.6 }}
//       >
//         <motion.h1
//           initial={{ y: -100, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.8 }}
//         >
//           Urban Green Solutions
//         </motion.h1>
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//         >
//           Urban areas face challenges related to environmental degradation, limited green spaces, and the need for better air quality, biodiversity, and residents’ well-being. 
//           With growing populations and limited land, creating and maintaining green spaces has become increasingly difficult.
//         </motion.p>

//         <motion.div
//           className="landing__features"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.7 }}
//         >
//           <motion.div
//             className="landing__feature"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             <FaTools className="landing__icon" />
//             <h3>AI-Based Identification</h3>
//             <p>Automated identification of potential green areas using computer vision.</p>
//           </motion.div>

//           <motion.div
//             className="landing__feature"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             <FaSeedling className="landing__icon" />
//             <h3>Optimized Plant Selection</h3>
//             <p>Recommendations for climate-resilient plants suited to urban environments.</p>
//           </motion.div>

//           <motion.div
//             className="landing__feature"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             <FaChartLine className="landing__icon" />
//             <h3>3D Visualization</h3>
//             <p>Design and simulate green spaces in a 3D environment.</p>
//           </motion.div>

//           <motion.div
//             className="landing__feature"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             <FaUsers className="landing__icon" />
//             <h3>Community Engagement</h3>
//             <p>A platform for residents to participate in greening initiatives.</p>
//           </motion.div>

//           <motion.div
//             className="landing__feature"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             <FaTree className="landing__icon" />
//             <h3>Automated Maintenance</h3>
//             <p>AI scheduling for optimal care of green spaces.</p>
//           </motion.div>
//         </motion.div>

//         <motion.button
//           className="landing__get-started"
//           onClick={handleGetStarted}
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//           transition={{ duration: 0.2 }}
//         >
//           Get Started
//         </motion.button>
//       </motion.div>
//     </motion.div>
//   );
// }

// export default Landing;


import React from 'react'; 
import './Landing.css'; 
import { FaTree, FaTools, FaChartLine, FaUsers, FaSeedling } from 'react-icons/fa'; 
import { useNavigate } from 'react-router-dom'; 
import { motion } from 'framer-motion'; // Importing framer-motion

const Landing = () => { 
  const navigate = useNavigate();

  const handleGetStarted = () => { 
    const token = localStorage.getItem('token'); 
    if (token) { 
      navigate('/home'); 
    } else { 
      // Redirect to the login/signup page if the token is not present 
      navigate('/loginsignup'); 
    } 
  };

  return (
    <motion.div
      className='landing'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="landing__logo-section">
        <motion.img
          src='logo.jpeg'
          alt="Logo"
          className="landing__logo"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.div
          className="landing__brand-name"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Vrikshamitra: Bringing Greenery to Urban Spaces
        </motion.div>
      </div>

      <motion.div
        className="landing__info-section"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Vrikshamitra: A Movement Toward a Greener Future
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Vrikshamitra is an innovative web application designed to promote urban green landscaping and encourage people to create sustainable green spaces in cities. The platform serves as a hub for nature enthusiasts, environmentalists, and common citizens who wish to contribute to a greener environment.
        </motion.p>

        <motion.div
          className="landing__features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="landing__feature"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <FaSeedling className="landing__icon" />
            <h3>🌿 Inspiring Green Space Posts</h3>
            <p>The app features posts from renowned celebrities, botanists, and environmentalists, showcasing beautiful green spaces, rooftop gardens, and urban plantations.</p>
          </motion.div>

          <motion.div
            className="landing__feature"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <FaUsers className="landing__icon" />
            <h3>🌱 Community Engagement & Idea Sharing</h3>
            <p>Vrikshamitra fosters a strong community where users can connect, share ideas, and discuss urban gardening techniques.</p>
          </motion.div>

          <motion.div
            className="landing__feature"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <FaChartLine className="landing__icon" />
            <h3>🌳 Event Organization & Green Space Identification</h3>
            <p>Organize green events like tree plantation drives and workshops, while identifying potential urban spaces for greenery.</p>
          </motion.div>

          <motion.div
            className="landing__feature"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <FaTools className="landing__icon" />
            <h3>🌼 Smart Plant Selection</h3>
            <p>Explore and select suitable plants for different environments based on climate, space, and maintenance needs.</p>
          </motion.div>

          <motion.div
            className="landing__feature"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <FaTree className="landing__icon" />
            <h3>🤖 AI-Powered Plant Disease Detection</h3>
            <p>Use machine learning to detect plant diseases, with suggestions for treatment and care.</p>
          </motion.div>
        </motion.div>

        <motion.button
          className="landing__get-started"
          onClick={handleGetStarted}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          Get Started
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default Landing;

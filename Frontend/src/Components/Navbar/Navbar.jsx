


// import React, { useState, useEffect } from 'react';
// import './Navbar.css';
// import { NavLink, useNavigate } from 'react-router-dom';
// import Profile from '../Profile/Profile';
// import BASE_URL from '../../services/Baseaddress';
// import { motion } from 'framer-motion'; // Import motion from framer-motion

// const Navbar = () => {
//   const [isProfileVisible, setIsProfileVisible] = useState(false);
//   const [userPhoto, setUserPhoto] = useState(null);
//   const token = localStorage.getItem('token');
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     navigate('/loginsignup'); // Redirect to login/signup page
//   };

//   const toggleProfileVisibility = () => {
//     setIsProfileVisible(!isProfileVisible);
//   };

//   useEffect(() => {
//     if (token) {
//       // Fetch user profile details including the photo
//       const fetchUserProfile = async () => {
//         try {
//           const response = await fetch('http://localhost:4000/api/user/profile', {
//             headers: {
//               Authorization: `Bearer ${token}`
//             }
//           });
//           const data = await response.json();
//           localStorage.setItem('user', data.username);
//           setUserPhoto(data.photo);
//           localStorage.setItem('photo', data.photo);
//           console.log(userPhoto);
//         } catch (error) {
//           console.error('Error fetching user profile:', error);
//         }
//       };
//       fetchUserProfile();
//     }
//   }, [token]);

//   return (
//     <motion.div 
//       className='navbar'
//       initial={{ opacity: 0 }} 
//       animate={{ opacity: 1 }} 
//       transition={{ duration: 0.5 }}
//     >
//       <div className="logo-section">
//         <img src="logo.jpeg" alt="Logo" className="logo" />
//         <div className="brand-name">Vrikshamitra</div>
//       </div>

//       <ul className="nav-links">
//         <motion.li 
//           initial={{ x: -100 }} 
//           animate={{ x: 0 }} 
//           transition={{ duration: 0.5 }} 
//         >
//           <NavLink to="/home" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
//         </motion.li>
//         <motion.li 
//           initial={{ x: -100 }} 
//           animate={{ x: 0 }} 
//           transition={{ duration: 0.5, delay: 0.2 }} 
//         >
//           <NavLink to="/my-smartfarm" className={({ isActive }) => (isActive ? 'active' : '')}>My SmartFarm</NavLink>
//         </motion.li>
//         <motion.li 
//           initial={{ x: -100 }} 
//           animate={{ x: 0 }} 
//           transition={{ duration: 0.5, delay: 0.4 }} 
//         >
//           <NavLink to="/greenspace-hub" className={({ isActive }) => (isActive ? 'active' : '')}>GreenSpace Hub</NavLink>
//         </motion.li>
//         <motion.li 
//           initial={{ x: -100 }} 
//           animate={{ x: 0 }} 
//           transition={{ duration: 0.5, delay: 0.6 }} 
//         >
//           <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink>
//         </motion.li>
//       </ul>

//       {token ? (
//         <>
//           <motion.div 
//             onClick={toggleProfileVisibility} 
//             className="profile-section"
//             whileHover={{ scale: 1.1 }} // Add hover effect
//             transition={{ type: 'spring', stiffness: 300 }}
//           >
//             <img 
//               src={userPhoto !== "profile_photo.jpg" ? `${BASE_URL}${userPhoto}` : 'profile_photo.jpg'} 
//               alt="User Profile" 
//               className="profile-pic" 
//             />
//           </motion.div>
//           {isProfileVisible && <Profile onClose={toggleProfileVisibility} />}
//           {isProfileVisible && <div className="backdrop" onClick={toggleProfileVisibility} />}
//         </>
//       ) : (
//         <motion.button 
//           className='login' 
//           onClick={handleLogin}
//           whileHover={{ scale: 1.05 }} // Hover effect for login button
//           transition={{ type: 'spring', stiffness: 300 }}
//         >
//           Login
//         </motion.button>
//       )}
//     </motion.div>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import Profile from '../Profile/Profile';
import BASE_URL from '../../services/Baseaddress';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isProfileVisible, setIsProfileVisible] = useState(false);
  const [userPhoto, setUserPhoto] = useState(null);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/loginsignup');
  };

  const toggleProfileVisibility = () => {
    setIsProfileVisible(!isProfileVisible);
  };

  useEffect(() => {
    if (token) {
      const fetchUserProfile = async () => {
        try {
          const response = await fetch('http://localhost:4000/api/user/profile', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await response.json();
          localStorage.setItem('user', data.username);
          setUserPhoto(data.photo);
          localStorage.setItem('photo', data.photo);
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      };
      fetchUserProfile();
    }
  }, [token]);

  return (
    <motion.div
      className="navbar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }} // Removed backgroundColor change
      transition={{ duration: 1 }} // Adjusted transition duration
    >
      <div className="logo-section">
        <img src="logo.jpeg" alt="Logo" className="logo" />
        <div className="brand-name">Vrikshamitra</div>
      </div>

      <ul className="nav-links">
        <motion.li
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <NavLink to="/home" className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
        </motion.li>
        <motion.li
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <NavLink to="/my-smartfarm" className={({ isActive }) => (isActive ? 'active' : '')}>
            My SmartFarm
          </NavLink>
        </motion.li>
        <motion.li
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <NavLink to="/greenspace-hub" className={({ isActive }) => (isActive ? 'active' : '')}>
            GreenSpace Hub
          </NavLink>
        </motion.li>
        <motion.li
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </motion.li>
      </ul>

      {token ? (
        <>
          <motion.div
            onClick={toggleProfileVisibility}
            className="profile-section"
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <img
              src={userPhoto !== "profile_photo.jpg" ? `${BASE_URL}${userPhoto}` : 'profile_photo.jpg'}
              alt="User Profile"
              className="profile-pic"
            />
          </motion.div>
          {isProfileVisible && <Profile onClose={toggleProfileVisibility} />}
          {isProfileVisible && <div className="backdrop" onClick={toggleProfileVisibility} />}
        </>
      ) : (
        <motion.button
          className="login"
          onClick={handleLogin}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          Login
        </motion.button>
      )}
    </motion.div>
  );
};

export default Navbar;
   
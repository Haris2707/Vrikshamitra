// import React from 'react'
// import './About.css'
// import Navbar from '../../Components/Navbar/Navbar'
// import { FaTree, FaTools, FaChartLine, FaUsers, FaSeedling } from 'react-icons/fa'; // Importing icons from react-icons

// const About = () => {
//   return (
//     <div>
//       <Navbar/>
//       <div className='about'>
//       <div className="about__info-section">
//         <h1>Urban Green Solutions</h1>
//         <p>
//           Urban areas face challenges related to environmental degradation, limited green spaces, and the need for better air quality, biodiversity, and residents’ well-being. 
//           With growing populations and limited land, creating and maintaining green spaces has become increasingly difficult.
//         </p>
//         <div className="about__features">
//           <div className="about__feature">
//             <FaTools className="about__icon" />
//             <h3>AI-Based Identification</h3>
//             <p>Automated identification of potential green areas using computer vision.</p>
//           </div>
//           <div className="about__feature">
//             <FaSeedling className="about__icon" />
//             <h3>Optimized Plant Selection</h3>
//             <p>Recommendations for climate-resilient plants suited to urban environments.</p>
//           </div>
//           <div className="about__feature">
//             <FaChartLine className="about__icon" />
//             <h3>3D Visualization</h3>
//             <p>Design and simulate green spaces in a 3D environment.</p>
//           </div>
//           <div className="about__feature">
//             <FaUsers className="about__icon" />
//             <h3>Community Engagement</h3>
//             <p>A platform for residents to participate in greening initiatives.</p>
//           </div>
//           <div className="about__feature">
//             <FaTree className="about__icon" />
//             <h3>Automated Maintenance</h3>
//             <p>AI scheduling for optimal care of green spaces.</p>
//           </div>
//         </div>
//         </div>
//     </div>
//     </div>
//   )
// }

// export default About


import React from 'react'
import './About.css'
import Navbar from '../../Components/Navbar/Navbar'
import { FaSeedling, FaUsers, FaTools, FaTree, FaRegLightbulb } from 'react-icons/fa'; // Importing icons from react-icons

const About = () => {
  return (
    <div>
      <Navbar/>
      <div className='about'>
        <div className="about__info-section">
          <h1>Vrikshamitra: Bringing Greenery to Urban Spaces</h1>
          <p>
            Vrikshamitra is an innovative web application designed to promote urban green landscaping 
            and encourage people to create sustainable green spaces in cities. The platform serves as 
            a hub for nature enthusiasts, environmentalists, and common citizens who wish to contribute 
            to a greener environment.
          </p>
          <div className="about__features">
            <div className="about__feature">
              <FaRegLightbulb className="about__icon" />
              <h3>Inspiring Green Space Posts</h3>
              <p>
                Featuring posts from renowned celebrities, botanists, and environmentalists, showcasing 
                green spaces, rooftop gardens, and urban plantations to inspire users.
              </p>
            </div>
            <div className="about__feature">
              <FaUsers className="about__icon" />
              <h3>Community Engagement & Idea Sharing</h3>
              <p>
                A platform for users to connect, share ideas, and discuss urban gardening techniques, 
                fostering a strong green community.
              </p>
            </div>
            <div className="about__feature">
              <FaTree className="about__icon" />
              <h3>Event Organization & Green Space Identification</h3>
              <p>
                Users can organize green events like tree plantation drives, workshops, and identify urban 
                spaces where greenery can be introduced, such as rooftops and parks.
              </p>
            </div>
            <div className="about__feature">
              <FaSeedling className="about__icon" />
              <h3>Smart Plant Selection</h3>
              <p>
                Provides recommendations for selecting plants based on local climate, space availability, 
                and maintenance requirements for urban environments.
              </p>
            </div>
            <div className="about__feature">
              <FaTools className="about__icon" />
              <h3>AI-Powered Plant Disease Detection</h3>
              <p>
                Using machine learning, the app helps users diagnose plant diseases and provides treatment 
                suggestions to make plant care easier for urban gardeners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

// // import React from 'react'
// // import './Home.css'
// // import Navbar from '../../Components/Navbar/Navbar'
// // import Homeleft from '../../Components/homeLeft/homeleft'
// // import HomeMiddle from '../../Components/homeMiddle/homeMiddle'
// // import HomeRight from '../../Components/homeRight/homeRight'
// // const Home = () => {
// //   return (
// //     <div>
// //       <Navbar/>
// //       <div className='home'>
// //         {/* <div className="homeLeft-main"></div> */}
// //         <div className="homeMiddle-main"><HomeMiddle/></div>
// //         <div className="homeRight-main"><HomeRight/><Homeleft/></div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default Home

// import React from 'react';
// import './Home.css';
// import Navbar from '../../Components/Navbar/Navbar';
// import HomeLeft from '../../Components/HomeLeft/HomeLeft';
// import HomeMiddle from '../../Components/HomeMiddle/HomeMiddle';
// import HomeRight from '../../Components/HomeRight/HomeRight';

// const Home = () => {
//   return (
//     <div>
//       <Navbar />
//       <div className='home'>
//         {/* <div className="homeLeft-main"></div> */}
//         <div className="homeMiddle-main">
//           <HomeMiddle />
//         </div>
//         <div className="homeRight-main">
//           <HomeRight />
//           <HomeLeft />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;

import React from 'react';
import './Home.css';
import Navbar from '../../Components/Navbar/Navbar';
import HomeLeft from '../../Components/HomeLeft/HomeLeft';
import HomeMiddle from '../../Components/HomeMiddle/HomeMiddle';
import HomeRight from '../../Components/HomeRight/HomeRight';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className='home'>
        {/* Using motion.div for animations */}
        <motion.div
          className="homeMiddle-main"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HomeMiddle />
        </motion.div>

        <div className="homeRightLeft-wrapper">
          <motion.div
            className="homeRight-main"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HomeRight />
          </motion.div>

          <motion.div
            className="homeLeft-main"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HomeLeft />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;

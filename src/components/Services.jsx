import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import lionLogo from '../assets/lion-logo.png';

const Services = () => {
  const { ref: headingRef, inView: headingInView } = useInView({ triggerOnce: true, threshold: 0.01 });
  const { ref: subHeadingRef, inView: subHeadingInView } = useInView({ triggerOnce: true, threshold: 0.01 });

  const serviceData = [
    {
      title: "Frontend Development (React.js)",
      description:
        "Building dynamic, responsive UI with React.js, state management via Redux or Context API, and reusable components using Tailwind, MUI, or Styled Components.",
    },
    {
      title: "Backend Development (Node.js & Express.js)",
      description:
        "Creating RESTful and GraphQL APIs, handling authentication, file uploads, and middleware in Node/Express.",
    },
    {
      title: "Database Management (MongoDB)",
      description:
        "Designing schemas, managing NoSQL data, optimizing queries using Mongoose, indexing, and aggregations.",
    },
    {
      title: "Authentication & Authorization",
      description:
        "JWT, OAuth logins (Google/GitHub), role-based access control (RBAC), and password security with bcrypt.",
    },
    {
      title: "Real-Time Features (Socket.io & WebRTC)",
      description:
        "Real-time chat, notifications, typing indicators, and video/audio calling with WebRTC integration.",
    },
  ];

  return (
    <div className='text-white py-16'>
      <div className='container mx-auto px-4 text-center'>
        {/* Heading */}
        <motion.h2
          ref={headingRef}
          initial={{ opacity: 0, y: 100 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className='text-3xl md:text-4xl font-bold underline mb-8'
        >
          Services
        </motion.h2>

        {/* Subheading */}
        <motion.p
          ref={subHeadingRef}
          initial={{ opacity: 0, y: 100 }}
          animate={subHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className='mb-12 text-gray-400'
        >
          From frontend design to backend architecture, I create seamless and efficient digital solutions.
        </motion.p>

        {/* Services Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-8'>
          {serviceData.map((service, index) => {
            const { ref: cardRef, inView: cardInView } = useInView({ triggerOnce: true, threshold: 0.01 });

            return (
              <motion.div
                ref={cardRef}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={cardInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className='border-2 border-yellow-400 bg-gradient-to-br from-yellow-900/80 to-yellow-800/60 rounded-lg p-6 text-center hover:shadow-lg hover:shadow-yellow-500 hover:bg-yellow-900/60 transition-shadow duration-300'
                key={index}
              >
                <img src={lionLogo} alt="Lion Symbol" className="w-10 h-10 mx-auto object-contain left-0"/>
                <h3 className='text-lg sm:text-xl lg:text-3xl font-bold mt-4 text-yellow-300'>{service.title}</h3>
                <p className='mt-6 text-md text-yellow-100'>{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
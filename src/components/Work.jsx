import React from 'react';
import project1 from '../assets/project1.png';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Work = () => {
  const { ref: headingRef, inView: headingInView } = useInView({ triggerOnce: true, threshold: 0.01 });
  const { ref: subHeadingRef, inView: subHeadingInView } = useInView({ triggerOnce: true, threshold: 0.01 });

  const projects = [
    {
      id: 1,
      title: "abcd",
      description: "lorem10asdasdddddddddddddddddd ",
      image: project1,
    },
    {
      id: 2,
      title: "vddv",
      description: "Advdvdsvddddddddddddddd.",
      image: project1,
    },
    {
      id: 3,
      title: "sdvsdv",
      description: "dsvdvsdsvsvsvsvsvsvsvsvsvs.",
      image: project1,
    }
  ];

  return (
    <div id='projects' className='py-12 bg-black from-yellow-900/80 to-yellow-800/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>

        <motion.h2
          ref={headingRef}
          initial={{ opacity: 0, y: 100 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className='text-4xl text-yellow-300 underline font-bold text-center mb-12'
        >
          My Work
        </motion.h2>

        <motion.p
          ref={subHeadingRef}
          initial={{ opacity: 0, y: 100 }}
          animate={subHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className='text-yellow-200 mb-12 text-center'
        >
          These are the Projects that showcase my skills in MERN Stack Development.
        </motion.p>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
          {projects.map((project, index) => {
            const { ref: cardRef, inView: cardInView } = useInView({ triggerOnce: true, threshold: 0.01 });

            return (
              <motion.div
                ref={cardRef}
                initial={{ opacity: 0, y: 50 }}
                animate={cardInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.3, duration: 0.5 }}
                key={project.id}
                className='bg-yellow-900/80 overflow-hidden shadow-lg rounded-lg p-2 hover:bg-yellow-800/90 hover:shadow-md hover:shadow-yellow-500 transition duration-500'
              >
                <img
                  src={project.image}
                  className='w-full h-48 object-cover rounded-lg'
                  alt={project.title}
                />
                <div className='text-yellow-300 p-6'>
                  <h2 className='p-2 text-xl font-semibold text-yellow-400'>{project.title}</h2>
                  <p className='ml-2 mb-2 text-sm text-yellow-100'>{project.description}</p>

                  {project.link && (
                    <a href={project.link} target='_blank' rel='noopener noreferrer'>
                      <motion.button
                        className='p-2 rounded-full w-[7rem] mt-2 ml-2 relative overflow-hidden border border-transparent text-yellow-300'
                        initial={{ boxShadow: '0 0 8px #CD1C18' }}
                        animate={{
                          boxShadow: ['0 0 8px #CD1C18', '0 0 8px #4B0082'],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: 'reverse',
                        }}
                      >
                        Link
                      </motion.button>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Work;

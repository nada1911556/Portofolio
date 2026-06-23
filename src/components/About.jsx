import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion';
import { styles } from '../style';
import { services } from '../constans/index';
import { fadeIn, textVariant } from '../utilis/motion';
import { SectionWrapper } from '../hoc';
const ServiceCard = ({ title, index, icon }) => (
  <Tilt className="w-[250px]">
    <motion.div
      variants={fadeIn('right', 'spring', index * 0.5, 0.75)} 
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }} 
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
         <img 
          src={icon} 
          alt={title} 
          className='w-16 h-16 object-contain' 
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>

      </div>
    </motion.div>
  </Tilt>
);
const About = () => {

  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
    </motion.div>
    <motion.p variants={fadeIn("","",0.1,1)} 
    className='mt-4 text-secondry text-[17px] max-w-3xl leading'>
      "I'm a skilled Front-End Developer with a passion for building immersive and interactive digital experiences. I specialize in transforming complex designs into pixel-perfect, highly responsive websites. By combining modern frameworks like React with creative styling and libraries like Framer Motion and Three.js, I bring static interfaces to life. I focus on writing clean, maintainable code and optimizing performance to deliver the best user experience."
    </motion.p>

<div className='mt-20 flex flex-row flex-wrap justify-center gap-10'>
  {services.map((service, index) => (
    <ServiceCard key={service.title} index={index} {...service} />
  ))}
</div>
    </>
  );
};

export default SectionWrapper(About, "about");


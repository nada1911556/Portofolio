import {motion} from 'framer-motion'; 
import { styles } from '../style';
import { SectionWrapper } from '../hoc';
import { textVariant } from '../utilis/motion';
import  BallCanvas from './canvas/Ball';
import { technologies } from '../constans/index';  
const Tech = () => {
  return (
    <div className='flex justify-center gap-10 flex-row flex-wrap'>
      {technologies.map((technology)=>(
        <div className='w-28 h-28' key={technology.name}>
          <BallCanvas icon={technology.icon}/>

        </div>
      ))}
    </div>
  )
}

export default Tech

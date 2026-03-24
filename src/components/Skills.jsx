import { motion } from "framer-motion"
import { FaChartLine, FaAws } from "react-icons/fa"
import { SiPython, SiDjango, SiStreamlit, SiFastapi, SiMongodb, SiPostgresql, SiGit, SiDocker, SiOpencv, SiMediapipe, SiScikitlearn, SiNumpy, SiPandas, SiCplusplus } from "react-icons/si"

const skills = [
  { name: "Python", icon: <SiPython size={50} /> },
  { name: "C/C++", icon: <SiCplusplus size={50} /> },
  { name: "Django", icon: <SiDjango size={50} /> },
  { name: "Streamlit", icon: <SiStreamlit size={50} /> },
  { name: "FastAPI", icon: <SiFastapi size={50} /> },
  { name: "OpenCV", icon: <SiOpencv size={50} /> },
  { name: "MediaPipe", icon: <SiMediapipe size={50} /> },
  { name: "scikit-learn", icon: <SiScikitlearn size={50} /> },
  { name: "NumPy & pandas", icon: <SiNumpy size={50} /> },
  { name: "Data Visualization", icon: <FaChartLine size={50} /> },
  { name: "PostgreSQL", icon: <SiPostgresql size={50} /> },
  { name: "MongoDB", icon: <SiMongodb size={50} /> },
  { name: "Docker", icon: <SiDocker size={50} /> },
  { name: "AWS", icon: <FaAws size={50} /> },
  { name: "Git", icon: <SiGit size={50} /> },
]

export default function Skills() {
  return (
    <div className="mt-3 lg:mt-16 pb-10 lg:pb-16 px-5 lg:px-28" id="skills">
      <motion.h2 className="text-2xl lg:text-3xl text-center font-light" initial={{ opacity: 0, y: -15 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }} viewport={{ once: true }}>
        My <span className="font-medium">Skills</span>
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 text-base font-normal mt-7 lg:mt-16 place-items-center gap-y-6 lg:gap-y-12">
        {skills.map((skill, i) => (
          <motion.div key={skill.name} className="bg-white border hover:bg-black hover:text-white transition-all duration-300 cursor-pointer border-black rounded p-3 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-5" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.05 }} viewport={{ once: true, margin: "-30px" }}>
            {skill.icon}
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

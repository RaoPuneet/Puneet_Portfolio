import { motion } from 'framer-motion'

const anim = { initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }, viewport: { once: true, margin: "-50px" } }

export default function About() {
  return (
    <div className="px-5 lg:px-28 py-10 lg:py-16 flex justify-between gap-8 flex-col lg:flex-row" id="about">
      <motion.div className="lg:w-1/2" {...anim} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
        <img src="/assets/about-me.svg" alt="About Me" />
      </motion.div>
      <motion.div className="lg:w-1/2" {...anim} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}>
        <h2 className="lg:text-3xl text-2xl mt-4 lg:mt-0 font-light">About <span className="font-medium">Me</span></h2>
        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10 font-light">I'm an AI/ML Engineer and Computer Science student at Lovely Professional University, pursuing my B.Tech in CSE. I specialize in building intelligent systems and scalable machine learning solutions.</p>
        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5 font-light">My expertise spans Python, C/C++, scikit-learn, NumPy, pandas, OpenCV, and MediaPipe, along with frameworks like Django and Streamlit. I develop end-to-end ML pipelines, from data preprocessing and model training to deployment and monitoring.</p>
        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5 font-light">When I’m not coding, I enjoy exploring AI-driven creativity (like GAN artwork), participating in competitive programming challenges, and building tools that simplify daily workflows.</p>
      </motion.div>
    </div>
  )
}

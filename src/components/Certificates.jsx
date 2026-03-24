import { motion } from "framer-motion"
import { FaCertificate } from "react-icons/fa"

const certificates = [
  {
    title: "Legacy Responsive Web Design V8",
    issuer: "freeCodeCamp",
    date: "Oct 2023",
    link: "https://www.freecodecamp.org/certification/raopuneet2003/responsive-web-design",
  },
  {
    title: "Master Generative AI & Generative AI Tools (ChatGPT & more)",
    issuer: "Coursera",
    date: "Aug 2023",
    link: "https://drive.google.com/file/d/1sllXwV2yrKy7stXSThxwYP0hMgNUvTk4/view?usp=drive_link",
  },
  {
    title: "Cloud Computing | NPTEL Online Certification",
    issuer: "IIT Kharagpur",
    date: "Jan 2026 - Present",
    link: "#",
  },
]

export default function Certificates() {
  return (
    <section className="py-16 lg:py-24" id="certificates">
      <div className="px-5 lg:px-28">
        <div className="text-center">
          <h2 className="text-2xl lg:text-3xl font-light">
            My <span className="font-medium">Certificates</span>
          </h2>
          <p className="text-[#71717A] text-sm lg:text-base mt-4 font-light max-w-2xl mx-auto">
            A snapshot of certifications and trainings I have completed to strengthen my skills in AI/ML, cloud computing, and software development.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {certificates.map((cert) => (
            <motion.div
              key={cert.title}
              className="border border-black/10 rounded-2xl p-6 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
                  <FaCertificate size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium">{cert.issuer}</p>
                  <p className="text-[11px] text-black/40">{cert.date}</p>
                </div>
              </div>
              <h3 className="mt-5 text-base font-semibold">{cert.title}</h3>
              <a href={cert.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-black/60 hover:text-black">
                View Certificate
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

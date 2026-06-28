import { motion } from 'framer-motion'

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">About Me</h2>
          <span className="section-title-accent" />
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-3xl">
            I'm a Software Engineer with 1 year of experience in Java backend
            development. I enjoy building scalable backend applications,
            designing REST APIs, and developing clean, maintainable solutions
            using Java, Spring Boot, MySQL, and modern web technologies. I'm
            always eager to learn new technologies and enhance my development
            skills through real-world projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

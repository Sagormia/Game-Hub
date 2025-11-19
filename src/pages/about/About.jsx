import { motion } from "framer-motion";
import useTitle from "../../hooks/useTitle";

const About = () => {
  useTitle("About");
  return (
    <div className="container py-20">
      {/* Header Section */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold mb-6 text-black"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About <span className="text-[#632ee3]">Gamehub</span>
      </motion.h1>

      {/* Intro Section */}
      <motion.p
        className="text-lg  leading-relaxed mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Welcome to <span className="text-[#632ee3] font-semibold">Gamehub</span> — 
        an immersive digital space designed for gamers and developers alike. 
        Our platform is built to bridge the gap between creativity and community, 
        helping indie game creators reach new audiences while giving players 
        access to unique and inspiring gaming experiences.
      </motion.p>
      
      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        <motion.div
            className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
        >
            <h2 className="text-2xl font-bold text-[#632ee3] mb-4">
            🎯 Our Mission
            </h2>
            <p className="leading-relaxed">
            At Gamehub, our mission is to empower independent developers by providing 
            a platform that celebrates innovation, creativity, and passion for gaming. 
            We believe that every developer — no matter how small their team — deserves 
            a stage to showcase their work. Gamehub gives them that stage while providing 
            players with access to a world of exciting, offbeat, and original games.
            </p>
        </motion.div>
        <motion.div
            className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
        >
            <h2 className="text-2xl font-bold text-[#632ee3] mb-4">
            🌍 Our Vision
            </h2>
            <p className="leading-relaxed">
            We envision a world where gaming is more than entertainment — it’s 
            an ecosystem of creativity, collaboration, and inspiration. Through 
            Gamehub, we aim to create a thriving hub where gamers can discover 
            hidden gems, developers can build their audiences, and both can 
            connect through shared passion and respect for art in game design.
            </p>
        </motion.div>
     </div>

      {/* Community Section */}
      <motion.div
        className="mb-8 mt-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-[#632ee3] mb-4">
          💬 Join the Community
        </h2>
        <p className=" leading-relaxed">
          Gamehub isn’t just a library — it’s a growing community of gamers, 
          developers, and dreamers. Join us to stay updated with new indie titles, 
          support developers by trying their games, and share feedback that helps 
          shape future releases. Together, we can make gaming more inclusive, 
          diverse, and innovative than ever before.
        </p>
      </motion.div>

      {/* Closing Note */}
      <motion.p
        className=" italic"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        “Every great game starts with a small idea — and Gamehub is where those ideas find their audience.”
      </motion.p>
    </div>
  );
};

export default About;

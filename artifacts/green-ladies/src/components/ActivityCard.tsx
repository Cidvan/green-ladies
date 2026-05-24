import { CalendarDays, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import type { Program } from "@/data/programs";

type Props = {
  program: Program;
  index?: number;
};

export default function ActivityCard({ program, index = 0 }: Props) {
  return (
    <motion.article
      className="program-card"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -8 }}
    >
      <div className="program-image">
        <img src={program.image} alt={program.title} />
        <span className="badge program-badge">{program.category}</span>
      </div>

      <div className="program-body">
        <h3 className="program-title">{program.title}</h3>

        <div className="program-date">
          <CalendarDays size={16} />
          <span>{program.date}</span>
        </div>

        <p className="program-description">{program.description}</p>

        <ul className="check-list">
          {program.impact.map((item) => (
            <li key={item}>
              <CheckCircle2 size={17} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

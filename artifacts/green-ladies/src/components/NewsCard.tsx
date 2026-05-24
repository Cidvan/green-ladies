import { CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import type { NewsItem } from "@/data/news";

type Props = {
  item: NewsItem;
  index?: number;
};

export default function NewsCard({ item, index = 0 }: Props) {
  return (
    <motion.article
      className="news-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.48, delay: index * 0.07, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      <div className="news-meta">
        <span className="badge">{item.tag}</span>
        <span className="news-date">
          <CalendarDays size={15} />
          {item.date}
        </span>
      </div>

      <h3 className="news-title">{item.title}</h3>
      <p className="news-description">{item.description}</p>
    </motion.article>
  );
}

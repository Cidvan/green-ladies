import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "framer-motion";

type Props = {
  program: {
    id: string;
    title: string;
    description: string;
    date: string;
    category: string;
    image: string;
  };
  index: number;
};

export default function ActivityCard({ program, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-border/50">
        <div className="aspect-[4/3] overflow-hidden relative">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <Badge className="absolute top-4 right-4 z-20 bg-accent text-accent-foreground border-none">
            {program.category}
          </Badge>
        </div>
        <CardHeader>
          <CardTitle className="text-xl text-primary font-bold">{program.title}</CardTitle>
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{program.date}</div>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-sm text-foreground/80 leading-relaxed">
            {program.description}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
}

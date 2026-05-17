import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type Props = {
  item: {
    id: string;
    title: string;
    date: string;
    description: string;
  };
  index: number;
};

export default function NewsCard({ item, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
        <CardHeader>
          <div className="text-xs font-medium text-muted-foreground mb-2">{item.date}</div>
          <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription className="text-foreground/70">{item.description}</CardDescription>
        </CardContent>
        <CardFooter>
          <Button variant="ghost" className="p-0 text-primary hover:text-primary/80 hover:bg-transparent flex items-center gap-2 group">
            Magbasa Pa
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

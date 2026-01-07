import { motion } from "framer-motion";

interface QuestionCardProps {
  number: number;
  question: string;
  delay?: number;
}

const QuestionCard = ({ number, question, delay = 0 }: QuestionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-card rounded-xl p-8 shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all duration-300"
    >
      <div className="flex gap-6">
        <div className="flex-shrink-0">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold text-lg">
            {number}
          </span>
        </div>
        <div className="flex-1 pt-1">
          <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
            {question}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default QuestionCard;

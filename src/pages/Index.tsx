import { motion } from "framer-motion";
import QuestionCard from "@/components/QuestionCard";

const questions = [
  "How does your current customer success strategy differ between Enterprise and Mid-Market customers?",
  "In the past year, what accomplishment is the customer success team most proud of?",
  "What behaviors or habits distinguish your highest-performing customer success team members?",
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Getting to Know Your Brex's Customer Success Management Team
          </h1>
          <p className="text-muted-foreground text-lg">
            These are questions I've found useful after working closely with customer success management teams. 💙
          </p>
        </motion.header>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <QuestionCard
              key={index}
              number={index + 1}
              question={question}
              delay={0.2 + index * 0.15}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;

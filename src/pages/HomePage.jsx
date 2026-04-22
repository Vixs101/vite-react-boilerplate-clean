import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageWrapper, FadeItem } from "@/components/common/PageWrapper";

const features = [
  { icon: Zap, title: "Lightning Fast", description: "Vite-powered dev server with instant HMR and optimized production builds.", badge: "Performance" },
  { icon: Shield, title: "Type Safe", description: "First-class support for TypeScript with strict mode ready configs.", badge: "Reliability" },
  { icon: BarChart3, title: "Scalable", description: "Zustand for state, React Query for server state, and a clean folder structure.", badge: "Architecture" },
];

export default function HomePage() {
  return (
    <PageWrapper>
      <FadeItem className="text-center py-20 space-y-6">
        <Badge variant="secondary" className="text-xs px-3 py-1">
          Production Ready Boilerplate
        </Badge>
        <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
          Build faster,{" "}
          <span className="text-primary">ship sooner</span>
        </h1>
        <p className="max-w-xl mx-auto text-lg text-muted-foreground">
          Everything you need to build a production-ready React app: Vite, Tailwind CSS, shadcn/ui, Framer Motion, React Query, Zustand, and more.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button size="lg" className="gap-2">
            Get Started <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline">
            View Docs
          </Button>
        </div>
      </FadeItem>

      <FadeItem>
        <div className="grid gap-6 md:grid-cols-3 pb-16">
          {features.map(({ icon: Icon, title, description, badge }) => (
            <motion.div
              key={title}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-md bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant="outline" className="text-xs">{badge}</Badge>
                  </div>
                  <CardTitle className="text-lg">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </FadeItem>
    </PageWrapper>
  );
}

import { motion } from "framer-motion";
import { Users, TrendingUp, ShoppingCart, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageWrapper, FadeItem } from "@/components/common/PageWrapper";

const stats = [
  { title: "Total Revenue", value: "$45,231", change: "+20.1%", icon: DollarSign },
  { title: "Active Users", value: "2,350", change: "+15.3%", icon: Users },
  { title: "New Orders", value: "1,247", change: "+8.7%", icon: ShoppingCart },
  { title: "Growth Rate", value: "12.5%", change: "+4.2%", icon: TrendingUp },
];

export default function DashboardPage() {
  return (
    <PageWrapper>
      <FadeItem className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here is what is happening.</p>
      </FadeItem>

      <FadeItem>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ title, value, change, icon: Icon }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{value}</div>
                  <p className="text-xs text-green-600 mt-1">{change} from last month</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </FadeItem>
    </PageWrapper>
  );
}

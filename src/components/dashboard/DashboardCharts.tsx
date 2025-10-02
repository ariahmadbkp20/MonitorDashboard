import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  LineChart,
  PieChart,
  Activity,
  TrendingUp,
  DollarSign,
} from "lucide-react";

type ChartData = {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string[];
    borderColor?: string;
    fill?: boolean;
  }[];
};

const DashboardCharts = () => {
  const [dateRange, setDateRange] = useState<string>("7d");

  // Mock data for charts
  const volumeData: ChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Transaction Volume",
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: [
          "#2563eb",
          "#3b82f6",
          "#60a5fa",
          "#93c5fd",
          "#bfdbfe",
          "#dbeafe",
          "#eff6ff",
        ],
      },
    ],
  };

  const successRateData: ChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Success Rate",
        data: [95, 92, 98, 97, 94, 96, 93],
        borderColor: "#10b981",
        fill: false,
      },
    ],
  };

  const transactionTypeData: ChartData = {
    labels: [
      "Credit Card",
      "Debit Card",
      "Bank Transfer",
      "Digital Wallet",
      "Crypto",
    ],
    datasets: [
      {
        label: "Transaction Types",
        data: [300, 250, 150, 200, 100],
        backgroundColor: [
          "#2563eb",
          "#10b981",
          "#f59e0b",
          "#8b5cf6",
          "#ec4899",
        ],
      },
    ],
  };

  return (
    <div className="w-full bg-white dark:bg-gray-950 p-4 rounded-lg">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Transaction Analytics
        </h2>
        <div className="flex items-center mt-4 md:mt-0">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 hours</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Transactions
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95.2%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$24,685.50</div>
            <p className="text-xs text-muted-foreground">
              +18.2% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="volume">
        <TabsList className="mb-4">
          <TabsTrigger value="volume" className="flex items-center gap-2">
            <BarChart className="h-4 w-4" />
            Volume
          </TabsTrigger>
          <TabsTrigger value="success" className="flex items-center gap-2">
            <LineChart className="h-4 w-4" />
            Success Rate
          </TabsTrigger>
          <TabsTrigger value="types" className="flex items-center gap-2">
            <PieChart className="h-4 w-4" />
            Transaction Types
          </TabsTrigger>
        </TabsList>

        <TabsContent value="volume" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Volume</CardTitle>
              <CardDescription>
                Number of transactions processed per day over the selected time
                period.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              {/* Chart would be rendered here with a charting library */}
              <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                <div className="text-center">
                  <BarChart className="h-16 w-16 mx-auto text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Bar chart visualization of transaction volume
                  </p>
                  <p className="text-xs text-gray-400">
                    (Actual chart would be rendered here with a charting
                    library)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="success" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Success Rate</CardTitle>
              <CardDescription>
                Percentage of successful transactions over the selected time
                period.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              {/* Chart would be rendered here with a charting library */}
              <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                <div className="text-center">
                  <LineChart className="h-16 w-16 mx-auto text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Line chart visualization of success rates
                  </p>
                  <p className="text-xs text-gray-400">
                    (Actual chart would be rendered here with a charting
                    library)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="types" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Types</CardTitle>
              <CardDescription>
                Distribution of transactions by payment method.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              {/* Chart would be rendered here with a charting library */}
              <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                <div className="text-center">
                  <PieChart className="h-16 w-16 mx-auto text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Pie chart visualization of transaction types
                  </p>
                  <p className="text-xs text-gray-400">
                    (Actual chart would be rendered here with a charting
                    library)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DashboardCharts;

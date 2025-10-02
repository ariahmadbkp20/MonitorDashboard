import React, { useState } from "react";
import { Search, Bell, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import TransactionTable from "./dashboard/TransactionTable";
import DashboardCharts from "./dashboard/DashboardCharts";
import FilterPanel from "./dashboard/FilterPanel";
import TransactionDetails from "./dashboard/TransactionDetails";

const Home = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleTransactionSelect = (transaction: any) => {
    setSelectedTransaction(transaction);
    setDetailsOpen(true);
  };

  const navItems = [
    { name: "Dashboard", icon: "home", active: true },
    { name: "Transactions", icon: "credit-card", active: false },
    { name: "Analytics", icon: "bar-chart", active: false },
    { name: "Reports", icon: "file-text", active: false },
    { name: "Settings", icon: "settings", active: false },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - Desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-20 flex-shrink-0 w-64 bg-card border-r border-border transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:relative lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-16 px-4 border-b border-border">
            <h1 className="text-xl font-bold">TransMon</h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="lg:hidden"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`flex items-center px-4 py-2 text-sm rounded-md ${item.active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-accent"}`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.name}
              </a>
            ))}
          </nav>
          <div className="p-4 border-t border-border">
            <div className="flex items-center">
              <Avatar>
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
                  alt="User"
                />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="ml-3">
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs text-muted-foreground">
                  admin@example.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="mr-2 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold lg:hidden">TransMon</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search transactions..." className="pl-8" />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search transactions..." className="pl-8" />
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="flex flex-col space-y-6">
            {/* Dashboard Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <h2 className="text-2xl font-bold">Transaction Dashboard</h2>
              <div className="flex items-center space-x-2 mt-2 md:mt-0">
                <Button variant="outline" size="sm">
                  Export
                </Button>
                <Button size="sm">Refresh Data</Button>
              </div>
            </div>

            {/* Dashboard Charts */}
            <Card>
              <CardContent className="p-6">
                <DashboardCharts />
              </CardContent>
            </Card>

            {/* Transactions Section */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Filter Panel */}
              <div className="w-full lg:w-1/4">
                <Card className="h-full">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-medium mb-4">Filters</h3>
                    <FilterPanel />
                  </CardContent>
                </Card>
              </div>

              {/* Transaction Table */}
              <div className="w-full lg:w-3/4">
                <Card>
                  <CardContent className="p-6">
                    <Tabs defaultValue="all">
                      <div className="flex justify-between items-center mb-4">
                        <TabsList>
                          <TabsTrigger value="all">
                            All Transactions
                          </TabsTrigger>
                          <TabsTrigger value="successful">
                            Successful
                          </TabsTrigger>
                          <TabsTrigger value="failed">Failed</TabsTrigger>
                          <TabsTrigger value="pending">Pending</TabsTrigger>
                        </TabsList>
                      </div>
                      <TabsContent value="all">
                        <TransactionTable
                          onSelectTransaction={handleTransactionSelect}
                        />
                      </TabsContent>
                      <TabsContent value="successful">
                        <TransactionTable
                          onSelectTransaction={handleTransactionSelect}
                          status="successful"
                        />
                      </TabsContent>
                      <TabsContent value="failed">
                        <TransactionTable
                          onSelectTransaction={handleTransactionSelect}
                          status="failed"
                        />
                      </TabsContent>
                      <TabsContent value="pending">
                        <TransactionTable
                          onSelectTransaction={handleTransactionSelect}
                          status="pending"
                        />
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <TransactionDetails
          transaction={selectedTransaction}
          open={detailsOpen}
          onClose={() => setDetailsOpen(false)}
        />
      )}
    </div>
  );
};

export default Home;

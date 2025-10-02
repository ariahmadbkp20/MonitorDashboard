import React, { useState } from "react";
import { Search, Calendar, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

interface FilterPanelProps {
  onFilterChange?: (filters: FilterState) => void;
}

interface FilterState {
  search: string;
  status: string[];
  dateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  amountRange: [number, number];
  transactionTypes: string[];
}

const FilterPanel = ({ onFilterChange = () => {} }: FilterPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: [],
    dateRange: {
      from: undefined,
      to: undefined,
    },
    amountRange: [0, 10000],
    transactionTypes: [],
  });

  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  const statusOptions = [
    { label: "Completed", value: "completed" },
    { label: "Pending", value: "pending" },
    { label: "Failed", value: "failed" },
    { label: "Refunded", value: "refunded" },
  ];

  const transactionTypeOptions = [
    { label: "Purchase", value: "purchase" },
    { label: "Withdrawal", value: "withdrawal" },
    { label: "Deposit", value: "deposit" },
    { label: "Transfer", value: "transfer" },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, search: e.target.value };
    setFilters(newFilters);
    onFilterChange(newFilters);
    updateActiveFiltersCount(newFilters);
  };

  const handleStatusChange = (value: string, checked: boolean) => {
    const newStatus = checked
      ? [...filters.status, value]
      : filters.status.filter((s) => s !== value);

    const newFilters = { ...filters, status: newStatus };
    setFilters(newFilters);
    onFilterChange(newFilters);
    updateActiveFiltersCount(newFilters);
  };

  const handleDateRangeChange = (range: { from?: Date; to?: Date }) => {
    const newFilters = {
      ...filters,
      dateRange: {
        from: range.from,
        to: range.to,
      },
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
    updateActiveFiltersCount(newFilters);
  };

  const handleAmountRangeChange = (value: number[]) => {
    const newFilters = {
      ...filters,
      amountRange: [value[0], value[1]] as [number, number],
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
    updateActiveFiltersCount(newFilters);
  };

  const handleTransactionTypeChange = (value: string, checked: boolean) => {
    const newTypes = checked
      ? [...filters.transactionTypes, value]
      : filters.transactionTypes.filter((t) => t !== value);

    const newFilters = { ...filters, transactionTypes: newTypes };
    setFilters(newFilters);
    onFilterChange(newFilters);
    updateActiveFiltersCount(newFilters);
  };

  const resetFilters = () => {
    const newFilters = {
      search: "",
      status: [],
      dateRange: {
        from: undefined,
        to: undefined,
      },
      amountRange: [0, 10000],
      transactionTypes: [],
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
    updateActiveFiltersCount(newFilters);
  };

  const updateActiveFiltersCount = (currentFilters: FilterState) => {
    let count = 0;
    if (currentFilters.search) count++;
    if (currentFilters.status.length > 0) count++;
    if (currentFilters.dateRange.from || currentFilters.dateRange.to) count++;
    if (
      currentFilters.amountRange[0] > 0 ||
      currentFilters.amountRange[1] < 10000
    )
      count++;
    if (currentFilters.transactionTypes.length > 0) count++;
    setActiveFiltersCount(count);
  };

  return (
    <div className="w-full bg-background p-4 rounded-lg border">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={handleSearchChange}
              className="pl-8"
            />
          </div>
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="ml-1 h-5 w-5 rounded-full p-0 flex items-center justify-center"
                  >
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="end">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Filters</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetFilters}
                    className="h-8 px-2 text-xs"
                  >
                    Reset
                  </Button>
                </div>
                <Separator />

                {/* Status Filter */}
                <div className="space-y-2">
                  <Label>Status</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {statusOptions.map((status) => (
                      <div
                        key={status.value}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={`status-${status.value}`}
                          checked={filters.status.includes(status.value)}
                          onCheckedChange={(checked) =>
                            handleStatusChange(status.value, checked === true)
                          }
                        />
                        <Label
                          htmlFor={`status-${status.value}`}
                          className="text-sm font-normal"
                        >
                          {status.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date Range Filter */}
                <div className="space-y-2">
                  <Label>Date Range</Label>
                  <div className="grid gap-2">
                    <CalendarComponent
                      mode="range"
                      selected={{
                        from: filters.dateRange.from,
                        to: filters.dateRange.to,
                      }}
                      onSelect={handleDateRangeChange}
                      className="border rounded-md p-3"
                    />
                  </div>
                </div>

                {/* Amount Range Filter */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Amount Range</Label>
                    <span className="text-xs text-muted-foreground">
                      ${filters.amountRange[0]} - ${filters.amountRange[1]}
                    </span>
                  </div>
                  <Slider
                    defaultValue={[0, 10000]}
                    value={[filters.amountRange[0], filters.amountRange[1]]}
                    max={10000}
                    step={100}
                    onValueChange={handleAmountRangeChange}
                    className="py-4"
                  />
                </div>

                {/* Transaction Type Filter */}
                <div className="space-y-2">
                  <Label>Transaction Type</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {transactionTypeOptions.map((type) => (
                      <div
                        key={type.value}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={`type-${type.value}`}
                          checked={filters.transactionTypes.includes(
                            type.value,
                          )}
                          onCheckedChange={(checked) =>
                            handleTransactionTypeChange(
                              type.value,
                              checked === true,
                            )
                          }
                        />
                        <Label
                          htmlFor={`type-${type.value}`}
                          className="text-sm font-normal"
                        >
                          {type.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button size="sm" onClick={() => setIsOpen(false)}>
                    Apply Filters
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.search && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 pl-2 pr-1"
              >
                Search:{" "}
                {filters.search.length > 15
                  ? `${filters.search.substring(0, 15)}...`
                  : filters.search}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => {
                    const newFilters = { ...filters, search: "" };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                    updateActiveFiltersCount(newFilters);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}

            {filters.status.length > 0 && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 pl-2 pr-1"
              >
                Status:{" "}
                {filters.status.length === 1
                  ? filters.status[0]
                  : `${filters.status.length} selected`}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => {
                    const newFilters = { ...filters, status: [] };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                    updateActiveFiltersCount(newFilters);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}

            {(filters.dateRange.from || filters.dateRange.to) && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 pl-2 pr-1"
              >
                Date Range
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => {
                    const newFilters = {
                      ...filters,
                      dateRange: { from: undefined, to: undefined },
                    };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                    updateActiveFiltersCount(newFilters);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}

            {(filters.amountRange[0] > 0 || filters.amountRange[1] < 10000) && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 pl-2 pr-1"
              >
                Amount: ${filters.amountRange[0]} - ${filters.amountRange[1]}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => {
                    const newFilters = { ...filters, amountRange: [0, 10000] };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                    updateActiveFiltersCount(newFilters);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}

            {filters.transactionTypes.length > 0 && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 pl-2 pr-1"
              >
                Types:{" "}
                {filters.transactionTypes.length === 1
                  ? filters.transactionTypes[0]
                  : `${filters.transactionTypes.length} selected`}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => {
                    const newFilters = { ...filters, transactionTypes: [] };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                    updateActiveFiltersCount(newFilters);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}

            {activeFiltersCount > 1 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={resetFilters}
              >
                Clear All
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;

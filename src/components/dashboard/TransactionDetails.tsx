import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Clock,
  CreditCard,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TransactionDetailsProps {
  transaction?: Transaction;
  open?: boolean;
  onClose?: () => void;
}

interface Transaction {
  id: string;
  date: string;
  amount: number;
  status: "success" | "pending" | "failed";
  type: string;
  currency: string;
  description?: string;
  metadata?: Record<string, any>;
  paymentMethod?: {
    type: string;
    last4?: string;
    expiryDate?: string;
  };
  customer?: {
    id: string;
    name: string;
    email: string;
  };
  timestamps?: {
    created: string;
    updated: string;
    processed?: string;
  };
}

const TransactionDetails: React.FC<TransactionDetailsProps> = ({
  transaction = {
    id: "txn_1234567890",
    date: "2023-06-15T14:30:45Z",
    amount: 299.99,
    status: "success",
    type: "payment",
    currency: "USD",
    description: "Monthly subscription payment",
    metadata: {
      product_id: "prod_123",
      subscription_id: "sub_456",
      promotion_code: "SUMMER20",
    },
    paymentMethod: {
      type: "credit_card",
      last4: "4242",
      expiryDate: "04/25",
    },
    customer: {
      id: "cus_987654321",
      name: "John Doe",
      email: "john.doe@example.com",
    },
    timestamps: {
      created: "2023-06-15T14:30:40Z",
      updated: "2023-06-15T14:30:45Z",
      processed: "2023-06-15T14:30:45Z",
    },
  },
  open = true,
  onClose = () => {},
}) => {
  const [isMetadataOpen, setIsMetadataOpen] = useState(false);
  const [isJsonViewOpen, setIsJsonViewOpen] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "pending":
        return <Clock className="h-5 w-5 text-amber-500" />;
      case "failed":
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "success":
        return "default";
      case "pending":
        return "secondary";
      case "failed":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] bg-background">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Transaction Details
            </DialogTitle>
            <Badge
              variant={getStatusBadgeVariant(transaction.status)}
              className="flex items-center gap-1"
            >
              {getStatusIcon(transaction.status)}
              <span className="capitalize">{transaction.status}</span>
            </Badge>
          </div>
        </DialogHeader>

        <ScrollArea className="pr-4 max-h-[calc(90vh-180px)]">
          <div className="space-y-6">
            {/* Transaction Summary */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Transaction ID
                  </p>
                  <p className="font-medium">{transaction.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{formatDate(transaction.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="font-medium text-lg">
                    {formatCurrency(transaction.amount, transaction.currency)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-medium capitalize">{transaction.type}</p>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            {transaction.customer && (
              <div>
                <h3 className="text-lg font-medium mb-2">
                  Customer Information
                </h3>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Customer ID
                      </p>
                      <p className="font-medium">{transaction.customer.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium">{transaction.customer.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">
                        {transaction.customer.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Payment Method */}
            {transaction.paymentMethod && (
              <div>
                <h3 className="text-lg font-medium mb-2">Payment Method</h3>
                <div className="bg-muted/30 p-4 rounded-lg flex items-start gap-3">
                  <CreditCard className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-medium capitalize">
                      {transaction.paymentMethod.type.replace("_", " ")}
                    </p>
                    {transaction.paymentMethod.last4 && (
                      <p className="text-sm text-muted-foreground">
                        •••• {transaction.paymentMethod.last4}
                        {transaction.paymentMethod.expiryDate &&
                          ` (Expires: ${transaction.paymentMethod.expiryDate})`}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            {transaction.description && (
              <div>
                <h3 className="text-lg font-medium mb-2">Description</h3>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <p>{transaction.description}</p>
                </div>
              </div>
            )}

            {/* Timestamps */}
            {transaction.timestamps && (
              <div>
                <h3 className="text-lg font-medium mb-2">Timestamps</h3>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Created
                      </span>
                      <span>{formatDate(transaction.timestamps.created)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Updated
                      </span>
                      <span>{formatDate(transaction.timestamps.updated)}</span>
                    </div>
                    {transaction.timestamps.processed && (
                      <>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">
                            Processed
                          </span>
                          <span>
                            {formatDate(transaction.timestamps.processed)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Metadata */}
            {transaction.metadata &&
              Object.keys(transaction.metadata).length > 0 && (
                <div>
                  <h3 className="text-lg font-medium mb-2">Metadata</h3>
                  <Collapsible
                    open={isMetadataOpen}
                    onOpenChange={setIsMetadataOpen}
                    className="bg-muted/30 p-4 rounded-lg"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Additional transaction metadata
                      </span>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm">
                          {isMetadataOpen ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent className="mt-2">
                      <div className="bg-muted/50 p-3 rounded-md space-y-2">
                        {Object.entries(transaction.metadata).map(
                          ([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-sm font-medium">
                                {key.replace("_", " ")}
                              </span>
                              <span className="text-sm">{String(value)}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              )}

            {/* Raw JSON View */}
            <div>
              <Collapsible
                open={isJsonViewOpen}
                onOpenChange={setIsJsonViewOpen}
                className="bg-muted/30 p-4 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Raw Transaction Data
                  </span>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm">
                      {isJsonViewOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="mt-2">
                  <pre className="bg-muted/50 p-3 rounded-md overflow-x-auto text-xs">
                    {JSON.stringify(transaction, null, 2)}
                  </pre>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Transactions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionDetails;

'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  STATS,
  MOCK_EXCEPTIONS,
  MOCK_INVOICES,
  MOCK_CLIENTS,
  RECENT_ACTIVITY,
  DEMO_USER,
  CHART_DATA,
  SPARKLINE_DATA,
} from '@/lib/data';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  StatCard,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Avatar,
  Table,
  Button,
  Input,
  Select,
} from '@/components/ui';
import { BarChart } from '@/components/charts';
import { AppHeader } from '@/components/layout';
import { cn } from '@/components/ui'; // cn is imported from ui.tsx
import { ExceptionDetailModal } from '@/components/modals';
import { AlertTriangle, CheckCircle, FileText, ArrowUpRight } from 'lucide-react';
import type { Exception, Invoice, Client } from '@/lib/types';

interface MergedException extends Exception {
  clientName: string;
  vendorName: string;
  invoiceNumber: string;
  invoiceAmount: number;
  invoiceDueDate: string;
}

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [filterClient, setFilterClient] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleQuickAction = useCallback((action: string) => {
    setToastMessage(`Action "${action}" triggered!`);
    // In a real app, this would dispatch state changes or API calls
  }, []);

  const mergedExceptions: MergedException[] = useMemo(() => {
    return MOCK_EXCEPTIONS.map((exception) => {
      const invoice = MOCK_INVOICES.find((inv) => inv.id === exception.invoiceId);
      const client = MOCK_CLIENTS.find((cl) => cl.id === exception.clientId);

      return {
        ...exception,
        clientName: client?.name || 'N/A',
        vendorName: invoice?.vendor || 'N/A',
        invoiceNumber: invoice?.invoiceNumber || 'N/A',
        invoiceAmount: invoice?.amount || 0,
        invoiceDueDate: invoice?.dueDate || 'N/A',
      };
    });
  }, []);

  const filteredExceptions = useMemo(() => {
    let tempExceptions = mergedExceptions;

    if (searchQuery) {
      tempExceptions = tempExceptions.filter(
        (e) =>
          e.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterClient !== 'all') {
      tempExceptions = tempExceptions.filter((e) => e.clientId === filterClient);
    }
    if (filterType !== 'all') {
      tempExceptions = tempExceptions.filter((e) => e.type === filterType);
    }
    if (filterSeverity !== 'all') {
      tempExceptions = tempExceptions.filter((e) => e.severity === filterSeverity);
    }
    if (filterStatus !== 'all') {
      tempExceptions = tempExceptions.filter((e) => e.status === filterStatus);
    }

    return tempExceptions;
  }, [mergedExceptions, searchQuery, filterClient, filterType, filterSeverity, filterStatus]);

  const handleRowClick = useCallback((exceptionId: string) => {
    setSelectedExceptionId(exceptionId);
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setSelectedExceptionId(null);
  }, []);

  const handleExportCsv = useCallback(() => {
    const headers = [
      'Exception ID', 'Invoice ID', 'Client Name', 'Vendor', 'Type', 'Severity',
      'Status', 'Identified At', 'Invoice Amount', 'Invoice Due Date', 'Description',
    ];
    const csvRows = [
      headers.join(','),
      ...filteredExceptions.map((e) =>
        [
          `"${e.id}"`,
          `"${e.invoiceId}"`,
          `"${e.clientName}"`,
          `"${e.vendorName}"`,
          `"${e.type}"`,
          `"${e.severity}"`,
          `"${e.status}"`,
          `"${formatDate(e.identifiedAt, { month: 'short', day: 'numeric', year: 'numeric' })}"`,
          `"${e.invoiceAmount}"`,
          `"${formatDate(e.invoiceDueDate, { month: 'short', day: 'numeric', year: 'numeric' })}"`,
          `"${e.description.replace(/"/g, '""')}"`, // Handle quotes in description
        ].join(',')
      ),
    ];
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'exceptions_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMessage('Exporting exceptions to CSV...');
  }, [filteredExceptions]);

  const selectedExceptionDetails = useMemo(() => {
    if (!selectedExceptionId) return null;
    const exception = MOCK_EXCEPTIONS.find((e) => e.id === selectedExceptionId);
    if (!exception) return null;
    const invoice = MOCK_INVOICES.find((inv) => inv.id === exception.invoiceId);
    const client = MOCK_CLIENTS.find((cl) => cl.id === exception.clientId);
    return { exception, invoice, client };
  }, [selectedExceptionId]);

  const getSeverityBadgeVariant = (severity: Exception['severity']): 'primary' | 'success' | 'warning' | 'danger' => {
    switch (severity) {
      case 'critical':
      case 'high':
        return 'danger';
      case 'medium':
        return 'warning';
      case 'low':
        return 'primary';
      default:
        return 'primary';
    }
  };

  const getStatusBadgeVariant = (status: Exception['status']): 'primary' | 'success' | 'warning' | 'danger' | 'secondary' => {
    switch (status) {
      case 'open':
      case 'escalated':
        return 'danger';
      case 'in_review':
        return 'warning';
      case 'resolved':
      case 'closed':
        return 'success';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      <AppHeader
        title="Exception Dashboard"
        subtitle={`Good morning, ${DEMO_USER.name}`}
        actions={
          <Button size="sm" href="/dashboard/intake">
            <PlusCircle size={16} className="mr-2" /> New Invoice
          </Button>
        }
      />

      {/* Section 2: KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Pending Exceptions"
          value={STATS.totalPendingExceptions}
          change="+12.5%"
          changeType="positive"
          sparklineData={SPARKLINE_DATA.totalPendingExceptions}
        />
        <StatCard
          title="High Urgency Exceptions"
          value={STATS.highUrgencyExceptions}
          change="-3.2%"
          changeType="negative"
          sparklineData={SPARKLINE_DATA.highUrgencyExceptions}
        />
        <StatCard
          title="Exceptions Due This Week"
          value={STATS.exceptionsDueThisWeek}
          change="+8.1%"
          changeType="positive"
          sparklineData={SPARKLINE_DATA.exceptionsDueThisWeek}
        />
        <StatCard
          title="Pending Exception Value"
          value={STATS.pendingExceptionValue}
          change="+5.0%"
          changeType="positive"
          sparklineData={SPARKLINE_DATA.pendingExceptionValue}
        />
      </div>

      {/* Section 3: Chart + Activity split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Exception Overview</CardTitle>
            <p className="text-zinc-600 text-sm">Last 12 weeks</p>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={CHART_DATA.weeklyLabels}
              data={CHART_DATA.exceptionsCount}
              title="Exceptions Count"
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {RECENT_ACTIVITY.map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 py-2 border-b border-zinc-50 last:border-0">
                  <Avatar name={activity.user} src={activity.avatar} />
                  <div className="flex-1">
                    <p className="text-zinc-700 text-sm font-medium">{activity.user}</p>
                    <p className="text-zinc-600 text-xs">{activity.action}</p>
                  </div>
                  <p className="text-zinc-400 text-xs">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section 4: Main data table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-xl">All Exceptions ({filteredExceptions.length})</CardTitle>
            <div className="flex items-center gap-2 flex-wrap">
              <Input
                placeholder="Search by invoice # or vendor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-auto"
              />
              <Select
                value={filterClient}
                onChange={(e) => setFilterClient(e.target.value)}
                className="w-full md:w-40"
              >
                <option value="all">All Clients</option>
                {MOCK_CLIENTS.map(client => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </Select>
              <Select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full md:w-40"
              >
                <option value="all">All Types</option>
                {Array.from(new Set(MOCK_EXCEPTIONS.map(e => e.type))).map(type => (
                  <option key={type} value={type}>{type.replace(/_/g, ' ')}</option>
                ))}
              </Select>
              <Select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="w-full md:w-40"
              >
                <option value="all">All Severities</option>
                {['critical', 'high', 'medium', 'low'].map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </Select>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full md:w-40"
              >
                <option value="all">All Statuses</option>
                {['open', 'in_review', 'resolved', 'escalated', 'closed'].map(s => (
                  <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                ))}
              </Select>
              <Button variant="secondary" onClick={handleExportCsv} size="sm">
                <FileText size={16} className="mr-2" /> Export CSV
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table
            headers={[
              'Exception ID',
              'Client',
              'Vendor',
              'Invoice #',
              'Type',
              'Severity',
              'Status',
              'Identified At',
              'Amount',
            ]}
            rows={filteredExceptions}
            renderRow={(exception, index) => (
              <tr
                key={exception.id}
                onClick={() => handleRowClick(exception.id)}
                className={cn(
                  'cursor-pointer hover:bg-zinc-50',
                  selectedExceptionId === exception.id && 'bg-zinc-100 border-l-4 border-zinc-900'
                )}
              >
                <td className="p-4 text-sm font-medium text-zinc-900">{exception.id.substring(0, 8)}</td>
                <td className="p-4 text-sm text-zinc-700">{exception.clientName}</td>
                <td className="p-4 text-sm text-zinc-700">{exception.vendorName}</td>
                <td className="p-4 text-sm text-zinc-700">{exception.invoiceNumber}</td>
                <td className="p-4 text-sm text-zinc-700 capitalize">{exception.type.replace(/_/g, ' ')}</td>
                <td className="p-4 text-sm">
                  <Badge variant={getSeverityBadgeVariant(exception.severity)}>
                    {exception.severity.charAt(0).toUpperCase() + exception.severity.slice(1)}
                  </Badge>
                </td>
                <td className="p-4 text-sm">
                  <Badge variant={getStatusBadgeVariant(exception.status)}>
                    {exception.status.charAt(0).toUpperCase() + exception.status.slice(1).replace(/_/g, ' ')}
                  </Badge>
                </td>
                <td className="p-4 text-sm text-zinc-700">
                  {formatDate(exception.identifiedAt, { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="p-4 text-sm text-zinc-700">{formatCurrency(exception.invoiceAmount)}</td>
              </tr>
            )}
          />
          <div className="p-4 text-sm text-zinc-600 border-t border-zinc-200">
            Showing {filteredExceptions.length} of {mergedExceptions.length} results
          </div>
        </CardContent>
      </Card>

      {/* Section 5: Quick Actions row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button onClick={() => handleQuickAction('Resolve Selected')} variant="secondary">
          <CheckCircle size={16} className="mr-2" /> Resolve All Open
        </Button>
        <Button onClick={() => handleQuickAction('Escalate High Severity')} variant="secondary">
          <AlertTriangle size={16} className="mr-2" /> Escalate High Severity
        </Button>
        <Button onClick={() => handleQuickAction('Generate Report')} variant="secondary">
          <FileText size={16} className="mr-2" /> Generate Exception Report
        </Button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg">
          {toastMessage}
        </div>
      )}

      {/* Exception Detail Modal */}
      {selectedExceptionDetails && (
        <ExceptionDetailModal
          isOpen={showModal}
          onClose={handleCloseModal}
          exception={selectedExceptionDetails.exception}
          invoice={selectedExceptionDetails.invoice}
          client={selectedExceptionDetails.client}
        />
      )}
    </div>
  );
}
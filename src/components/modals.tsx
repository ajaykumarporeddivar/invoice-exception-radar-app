'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  Search,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  CircleAlert,
  CheckCircle,
  FolderOpen,
  Trash2,
  ThumbsUp,
} from 'lucide-react';
import { Modal, Button, Badge, Avatar, Input, Spinner } from '@/components/ui';
import { Client, Invoice, Exception } from '@/lib/types'; // Assuming these types are correctly imported

interface EntityDetailModalProps {
  item: (Client | Invoice | Exception) | null;
  open: boolean;
  onClose: () => void;
  title: string;
}

export function EntityDetailModal({ item, open, onClose, title }: EntityDetailModalProps): JSX.Element {
  const formatValue = useCallback((key: string, value: unknown): React.ReactNode => {
    if (key.toLowerCase().includes('date') && typeof value === 'string' && value.length > 0) {
      try {
        const date = new Date(value);
        if (!isNaN(date.getTime())) {
          return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });
        }
      } catch (e) {
        // Fallback to original value if date parsing fails
      }
    }
    if (key.toLowerCase().includes('amount') && typeof value === 'number') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(value);
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return String(value);
  }, []);

  const getStatusBadgeVariant = useCallback((status: string | undefined): 'default' | 'info' | 'success' | 'warning' | 'danger' => {
    if (!status) return 'default';
    switch (status.toLowerCase()) {
      case 'open':
      case 'pending':
      case 'in_review':
      case 'onboarding':
      case 'overdue':
        return 'warning';
      case 'approved':
      case 'paid':
      case 'resolved':
      case 'active':
      case 'closed':
        return 'success';
      case 'rejected':
      case 'cancelled':
      case 'escalated':
      case 'inactive':
        return 'danger';
      default:
        return 'info';
    }
  }, []);

  if (!item) return <></>;

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-zinc-900 tracking-tight">{title}</h3>
          {(item as { status?: string }).status && (
            <Badge variant={getStatusBadgeVariant((item as { status: string }).status)}>
              {(item as { status: string }).status.replace(/_/g, ' ').toUpperCase()}
            </Badge>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
          {Object.entries(item).map(([key, value]) => {
            if (key === 'id' || key === 'userId') return null; // Skip ID fields
            return (
              <div key={key} className="flex flex-col">
                <span className="font-medium text-zinc-600 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^_/, '').trim()}:
                </span>
                <span className="text-zinc-800 break-words">
                  {formatValue(key, value)}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-8 flex justify-end space-x-3">
          <Button variant="success" onClick={onClose} className="hover:bg-emerald-600">
            <ThumbsUp className="h-4 w-4 mr-2" /> Approve
          </Button>
          <Button variant="secondary" onClick={onClose} className="hover:bg-zinc-200">
            <FolderOpen className="h-4 w-4 mr-2" /> Archive
          </Button>
          <Button variant="danger" onClick={onClose} className="hover:bg-red-700">
            <Trash2 className="h-4 w-4 mr-2" /> Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  confirmLabel?: string;
  variant?: 'danger' | 'info';
}

export function ConfirmModal({
  open,
  onClose,
  title,
  message,
  onConfirm,
  confirmLabel = 'Confirm',
  variant = 'info',
}: ConfirmModalProps): JSX.Element {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="p-6">
        <h3 className="text-xl font-bold text-zinc-900 tracking-tight mb-4">{title}</h3>
        <p className="text-zinc-600 mb-6">{message}</p>
        <div className="flex justify-end space-x-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={variant === 'danger' ? 'danger' : 'primary'}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

interface CommandPaletteItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  description?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandPaletteItem[];
}

export function CommandPalette({ open, onClose, items }: CommandPaletteProps): JSX.Element {
  const [search, setSearch] = useState<string>('');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50); // Auto-focus after modal transition
    }
  }, [open]);

  const filteredItems = items.filter(
    (item) =>
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0); // Reset index when search results change
  }, [search]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredItems[selectedIndex]) {
            router.push(filteredItems[selectedIndex].href);
            onClose();
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
        default:
          break;
      }
    },
    [open, filteredItems, selectedIndex, router, onClose]
  );

  useEffect(() => {
    if (open) {
      window.addEventListener('keydown', handleKeyDown);
    } else {
      window.removeEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, handleKeyDown]);

  useEffect(() => {
    // Scroll selected item into view
    if (resultsRef.current && filteredItems.length > 0) {
      const selectedElement = resultsRef.current.children[selectedIndex] as HTMLElement;
      selectedElement?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedIndex, filteredItems.length]);

  return (
    <Modal open={open} onClose={onClose} className="p-0">
      <div className="relative p-4">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search commands or navigate..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border-0 focus:ring-0 text-zinc-900 bg-transparent"
        />
        <X
          className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 cursor-pointer hover:text-zinc-600"
          onClick={onClose}
        />
      </div>
      {filteredItems.length > 0 ? (
        <div ref={resultsRef} className="max-h-80 overflow-y-auto border-t border-zinc-100 py-2">
          {filteredItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center px-4 py-2 cursor-pointer transition-colors duration-150
                ${index === selectedIndex ? 'bg-zinc-100' : 'hover:bg-zinc-50'}`}
            >
              {item.icon && <span className="mr-3 text-zinc-500">{item.icon}</span>}
              <div>
                <div className="font-medium text-zinc-800">{item.label}</div>
                {item.description && <div className="text-sm text-zinc-500">{item.description}</div>}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="p-4 text-zinc-500 text-sm text-center border-t border-zinc-100">
          No results found.
        </p>
      )}
    </Modal>
  );
}
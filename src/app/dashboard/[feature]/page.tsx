'use client'
import { useParams } from 'next/navigation'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Select, Label } from '@/components/ui'
import { AppHeader } from '@/components/layout'
import { ExceptionDetailModal } from '@/components/modals'
import { formatDate, formatCurrency } from '@/lib/utils'
import {
  MOCK_CLIENTS,
  MOCK_INVOICES,
  MOCK_EXCEPTIONS,
  STATS,
  DEMO_USER
} from '@/lib/data'
import { Search, Plus, Download, Eye, CheckCircle } from 'lucide-react'

// Types for strictness
import { Client, Invoice, Exception } from '@/lib/types'

// Helper to generate UUID-like strings
const generateId = (): string => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

export default function FeaturePage() {
  const params = useParams()
  const slug = (params.feature as string) ?? ''

  // Shared state for search and filters
  const [search, setSearch] = useState('')
  const [statusFilter, set
import React, { useState } from 'react';
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';
import './CreateMonthlyBudget.css'

type LineItem = {
  id: number
  description: string
  category: string
  amount: number
}

type MonthlyReportPDFProps = {
  month: string
  notes: string
  expenseNotes: string
  incomeRows: LineItem[]
  expenseRows: LineItem[]
  totalIncome: number
  totalExpenses: number
  balance: number
}

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 11 },
  header: { marginBottom: 20, borderBottom: '1px solid black', paddingBottom: 10 },
  title: { fontSize: 22, fontWeight: 'bold' },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 14, marginBottom: 8, fontWeight: 'bold' },
  tableHeader: { flexDirection: 'row', borderBottom: '1px solid black', paddingBottom: 4, marginBottom: 4 },
  tableRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  col1: { width: '40%' },
  col2: { width: '30%' },
  col3: { width: '30%', textAlign: 'right' },
  summaryBox: { marginTop: 25, padding: 12, border: '1 solid black' },
})

const MonthlyReportPDF = ({
  month,
  notes,
  expenseNotes,
  incomeRows,
  expenseRows,
  totalIncome,
  totalExpenses,
  balance,
}: MonthlyReportPDFProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Monthly Financial Report</Text>
        <Text>Month: {month || 'Not selected'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Income Breakdown</Text>
        <View style={styles.tableHeader}>
          <Text style={styles.col1}>Description</Text>
          <Text style={styles.col2}>Category</Text>
          <Text style={styles.col3}>Amount (₪)</Text>
        </View>
        {incomeRows.map(row => (
          <View key={row.id} style={styles.tableRow}>
            <Text style={styles.col1}>{row.description}</Text>
            <Text style={styles.col2}>{row.category}</Text>
            <Text style={styles.col3}>{row.amount}</Text>
          </View>
        ))}
        <Text>Total Income: ₪ {totalIncome}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Expense Breakdown</Text>
        <View style={styles.tableHeader}>
          <Text style={styles.col1}>Description</Text>
          <Text style={styles.col2}>Category</Text>
          <Text style={styles.col3}>Amount (₪)</Text>
        </View>
        {expenseRows.map(row => (
          <View key={row.id} style={styles.tableRow}>
            <Text style={styles.col1}>{row.description}</Text>
            <Text style={styles.col2}>{row.category}</Text>
            <Text style={styles.col3}>{row.amount}</Text>
          </View>
        ))}
        <Text>Total Expenses: ₪ {totalExpenses}</Text>
      </View>

      <View style={styles.summaryBox}>
        <Text>Final Balance: ₪ {balance}</Text>
        {notes && <Text>Notes: {notes}</Text>}
        {expenseNotes && <Text>Expenses notes: {expenseNotes}</Text>}
      </View>
    </Page>
  </Document>
)

function MonthlyFormPage() {
  const [month, setMonth] = useState('')
  const [notes, setNotes] = useState('')
  const [expenseNotes, setExpenseNotes] = useState('')
  const [incomeRows, setIncomeRows] = useState<LineItem[]>([
    { id: 1, description: 'Salary', category: 'Main job', amount: 0 },
  ])
  const [expenseRows, setExpenseRows] = useState<LineItem[]>([
    { id: 1, description: 'Rent', category: ' ', amount: 0 },
    { id: 2, description: 'Gas', category: ' ', amount: 0 },
    { id: 3, description: 'Water', category: '', amount: 0 },
    { id: 4, description: 'Electricity', category: '', amount: 0 },
    { id: 5, description: 'Medication', category: '', amount: 0 },
    { id: 6, description: 'Car', category: '', amount: 0 },
    { id: 7, description: 'Other fixed expenses', category: 'Fixed', amount: 0 },
  ])

  const totalIncome = incomeRows.reduce((sum, r) => sum + (Number.isFinite(r.amount) ? r.amount : 0), 0)
  const totalExpenses = expenseRows.reduce((sum, r) => sum + (Number.isFinite(r.amount) ? r.amount : 0), 0)
  const balance = totalIncome - totalExpenses

  // ---------------- API POST FUNCTION ----------------
  const handleSendToBackend = async () => {
    try {
      const payload = {
        month,
        notes,
        expenseNotes,
        incomeRows,
        expenseRows,
        totalIncome,
        totalExpenses,
        balance,
      }

      const response = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('Failed to save report to backend')
      console.log('Report saved to backend successfully')
    } catch (err) {
      console.error('Backend API error:', err)
    }
  }

  const handleDownloadPDF = async () => {
    await handleSendToBackend(); // שולח קודם ל-Backend

    try {
      const safeIncomeRows = incomeRows.map(r => ({
        id: r.id,
        description: r.description || '',
        category: r.category || '',
        amount: Number.isFinite(r.amount) ? r.amount : 0,
      }));

      const safeExpenseRows = expenseRows.map(r => ({
        id: r.id,
        description: r.description || '',
        category: r.category || '',
        amount: Number.isFinite(r.amount) ? r.amount : 0,
      }));

      const blob = await pdf(
        <MonthlyReportPDF
          month={month}
          notes={notes}
          expenseNotes={expenseNotes}
          incomeRows={safeIncomeRows}
          expenseRows={safeExpenseRows}
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
        />
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Monthly_Report_${month || 'report'}.pdf`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

    } catch (err) {
      console.error('PDF generation error:', err);
    }
  };

  const handleChangeRow = (
    type: 'income' | 'expense',
    id: number,
    field: 'description' | 'category' | 'amount',
    value: string,
  ) => {
    const setRows = type === 'income' ? setIncomeRows : setExpenseRows
    const rows = type === 'income' ? incomeRows : expenseRows
    setRows(
      rows.map((row) =>
        row.id === id
          ? { ...row, [field]: field === 'amount' ? Number(value) || 0 : value }
          : row,
      ),
    )
  }

  const handleAddRow = (type: 'income' | 'expense') => {
    const setRows = type === 'income' ? setIncomeRows : setExpenseRows
    const rows = type === 'income' ? incomeRows : expenseRows
    const nextId = rows.length ? Math.max(...rows.map((r) => r.id)) + 1 : 1
    setRows([...rows, { id: nextId, description: '', category: '', amount: 0 }])
  }

  const handleDeleteRow = (type: 'income' | 'expense', id: number) => {
    if (type === 'income') {
      setIncomeRows((prev) => prev.filter((row) => row.id !== id))
    } else {
      setExpenseRows((prev) => prev.filter((row) => row.id !== id))
    }
  }

  return (
    <div className="page-grid">

      <div className="form-exspeolumn">
        <h2 className="section-title">Generate monthly report</h2>
        <p className="muted small">Choose the month and add your income and expenses.</p>

        <div className="form-card">
          <div className="field">
            <label className="field-label" htmlFor="month">Month</label>
            <input
              id="month"
              type="month"
              className="field-input"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
          </div>
          <div className="field" style={{ marginTop: '0.75rem' }}>
            <label className="field-label" htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              className="field-textarea"
              placeholder="Write a note for this month (optional)…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <div className="form-card">
          <h3 className="section-subtitle">Incomes</h3>
          <div className="rows">
            {incomeRows.map((row) => (
              <div key={row.id} className="row">
                <input
                  className="row-input"
                  placeholder="Description (salary, side job...)"
                  value={row.description}
                  onChange={(e) => handleChangeRow('income', row.id, 'description', e.target.value)}
                />
                <input
                  className="row-input"
                  placeholder="Category"
                  value={row.category}
                  onChange={(e) => handleChangeRow('income', row.id, 'category', e.target.value)}
                />
                <input
                  className="row-amount"
                  placeholder="₪"
                  inputMode="decimal"
                  value={row.amount || ''}
                  onChange={(e) => handleChangeRow('income', row.id, 'amount', e.target.value)}
                />
                <button
                  type="button"
                  className="row-delete-btn"
                  onClick={() => handleDeleteRow('income', row.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="add-row-btn" onClick={() => handleAddRow('income')}>
            + Add income
          </button>
        </div>

        <div className="form-card">
          <h3 className="section-subtitle">Expenses</h3>
          <div className="rows">
            {expenseRows.map((row) => (
              <div key={row.id} className="row">
                <input
                  className="row-input"
                  placeholder="Description (rent, groceries...)"
                  value={row.description}
                  onChange={(e) => handleChangeRow('expense', row.id, 'description', e.target.value)}
                />
                <input
                  className="row-input"
                  placeholder="Category"
                  value={row.category}
                  onChange={(e) => handleChangeRow('expense', row.id, 'category', e.target.value)}
                />
                <input
                  className="row-amount"
                  placeholder="₪"
                  inputMode="decimal"
                  value={row.amount || ''}
                  onChange={(e) => handleChangeRow('expense', row.id, 'amount', e.target.value)}
                />
                <button
                  type="button"
                  className="row-delete-btn"
                  onClick={() => handleDeleteRow('expense', row.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div className="field" style={{ marginTop: '0.9rem' }}>
            <label className="field-label" htmlFor="expenseNotes">Expenses notes</label>
            <textarea
              id="expenseNotes"
              className="field-textarea"
              placeholder="Write notes about your expenses (optional)…"
              value={expenseNotes}
              onChange={(e) => setExpenseNotes(e.target.value)}
              rows={3}
            />
          </div>
          <div className="button-row">
            <button type="button" className="add-row-btn" onClick={() => handleAddRow('expense')}>
              + Add expense
            </button>
            <button type="button" className="add-row-btn" onClick={handleDownloadPDF}>
              Create PDF report
            </button>
          </div>
        </div>

      </div>

    </div>
  )
}

export default MonthlyFormPage;
import { Request, Response } from 'express'
import { Report } from '../models/report.js' // נניח שיש לך מודל בשם Budget

export const getDashboardData = async (req: Request, res: Response) => {
  try {
    // שליפת הדוח האחרון מהדאטהבייס
    const report = await Report.findOne({}, {}, { sort: { createdAt: -1 } })

    if (!report) {
      // אם אין נתונים, נחזיר default data
      return res.json({
        totalBalance: 0,
        monthIncome: 0,
        monthExpenses: 0,
        categories: [
          { name: 'Rent', spent: 0, budget: 0 },
          { name: 'Groceries', spent: 0, budget: 0 },
          { name: 'Transport', spent: 0, budget: 0 },
          { name: 'Fun', spent: 0, budget: 0 },
          { name: 'Health', spent: 0, budget: 0 },
        ],
      })
    }

    // אם יש דוח אמיתי, מחזירים אותו
    res.json({
      totalBalance: report.totalBalance,
      monthIncome: report.monthIncome,
      monthExpenses: report.monthExpenses,
      categories: report.categories,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
}
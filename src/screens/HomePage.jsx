import KpiTile from '../components/KpiTile'
import VariableExpense from '../components/VariableExpense'

const HomePage = ({ year, month, setYear, setMonth }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-8">
          Monthly Budget Tracker
        </h1>

        <p className="text-center text-gray-600 mb-8">
        Tracking: {month}/{year}
      </p>


        {/* Tiles Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            < KpiTile kpiTitle='Monthly Income'  kpiAmount='43564 '/>
            < KpiTile kpiTitle='Remaining Money'  kpiAmount='43564 '/>
            < KpiTile kpiTitle='Spent so Far'  kpiAmount='43564 '/>
        </div>


        {/* Fixed Expense List */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Fixed Expenses</h2>
          <ul className="bg-white rounded-2xl shadow-md divide-y divide-gray-200">
            <li className="flex justify-between p-4">
              <span className="text-gray-700">Rent</span>
              <span className="font-semibold">$1200</span>
            </li>
            <li className="flex justify-between p-4">
              <span className="text-gray-700">Internet</span>
              <span className="font-semibold">$50</span>
            </li>
            <li className="flex justify-between p-4">
              <span className="text-gray-700">Insurance</span>
              <span className="font-semibold">$200</span>
            </li>
          </ul>
        </div>


        {/* Variable Expenses */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Variable Expenses</h2>
            <VariableExpense />
        </div>
      </div>
  )
}

export default HomePage
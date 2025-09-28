const VariableExpense = () => {
  return (
        <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Expense name"
                className="flex-1 border rounded-lg px-3 py-2"
              />
              <input
                type="number"
                placeholder="Amount"
                className="w-32 border rounded-lg px-3 py-2"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Add
              </button>
            </div>
            <ul className="divide-y divide-gray-200">
              <li className="flex justify-between p-2">
                <span className="text-gray-700">Groceries</span>
                <span className="font-semibold">$100</span>
              </li>
              <li className="flex justify-between p-2">
                <span className="text-gray-700">Dining Out</span>
                <span className="font-semibold">$60</span>
              </li>
            </ul>
        </div>
  )
}

export default VariableExpense
import './App.css'

function App() {

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-8">
          Monthly Budget Tracker
        </h1>


        {/* Tiles Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-600">Monthly Income</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">$5000</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-600">Remaining Money</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">$3200</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-600">Spent so Far</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">$1800</p>
          </div>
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
        </div>
      </div>
    </>
  )
}

export default App

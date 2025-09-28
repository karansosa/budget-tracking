const KpiTile = ({kpiTitle, kpiAmount}) => {
  return (
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-600">{kpiTitle}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{kpiAmount}</p>
        </div>
  )
}

export default KpiTile
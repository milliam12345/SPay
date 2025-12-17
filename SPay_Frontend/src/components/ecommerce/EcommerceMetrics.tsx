export default function EcommerceMetrics({
  cardIcon: Icon,
  cardTitle,
  cardValue,
  cardColor,
}) {
  return ( 
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        
        <div className={`flex items-center justify-center w-12 h-12 bg-${cardColor}-100 rounded-xl dark:bg-${cardColor}-800`}>
          <Icon className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className={`text-sm text-${cardColor}-500 dark:text-${cardColor}-400`}>
              {cardTitle}
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {cardValue}
            </h4>
          </div>
        </div>

      </div> 
  );
}

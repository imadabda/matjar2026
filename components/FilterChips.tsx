import React from 'react'

export interface FilterOption {
  id: string
  label: string
  count?: number
}

interface FilterChipsProps {
  options: FilterOption[]
  selectedOption: string
  onSelect: (optionId: string) => void
}

export default function FilterChips({
  options,
  selectedOption,
  onSelect,
}: FilterChipsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isSelected = selectedOption === option.id
          return (
            <button
              key={option.id}
              onClick={() => onSelect(option.id)}
              className={`
                px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200
                flex items-center gap-2 border-2
                ${
                  isSelected
                    ? 'bg-primary-blue text-white border-primary-blue shadow-md transform scale-105'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-primary-blue hover:text-primary-blue hover:shadow-sm'
                }
              `}
            >
              <span>{option.label}</span>
              {option.count !== undefined && (
                <span
                  className={`
                    text-xs px-2 py-0.5 rounded-full
                    ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 text-gray-600'
                    }
                  `}
                >
                  {option.count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/**
 * HelpButton component
 * Triggers the instructions modal when clicked
 */

import React from 'react'
import { HelpCircle } from 'lucide-react'
import { Button } from './ui/button'

interface HelpButtonProps {
    onClick: () => void
}

export const HelpButton = React.memo<HelpButtonProps>(({ onClick }) => {
    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={onClick}
            className="text-slate-400 hover:text-white hover:bg-slate-800 hover:scale-110 active:scale-95 transition-all duration-200 ease-out focus:ring-2 focus:ring-blue-400"
            aria-label="Open help and instructions"
            title="Help (F1 or ?)"
        >
            <HelpCircle className="h-5 w-5 transition-transform duration-200" />
        </Button>
    )
})

HelpButton.displayName = 'HelpButton'

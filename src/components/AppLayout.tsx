import React, { type ReactNode } from 'react'

interface AppLayoutProps {
    children: ReactNode
}

interface HeaderProps {
    children: ReactNode
}

interface MainContentProps {
    children: ReactNode
}

interface SidebarProps {
    children: ReactNode
}

/**
 * Header section component for the app layout
 * Contains logo, DeckSelector, and HelpButton
 */
const Header = React.memo<HeaderProps>(({ children }) => {
    return (
        <header
            className="col-span-full mb-3 md:mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 transition-all duration-300 bg-slate-900/60 backdrop-blur-md rounded-xl p-4 border border-slate-700/50 shadow-lg"
            role="banner"
        >
            {children}
        </header>
    )
})

Header.displayName = 'AppLayout.Header'

/**
 * Main content section component
 * Contains CountDisplay, BettingStrategy, and CardSelectionGrid
 */
const MainContent = React.memo<MainContentProps>(({ children }) => {
    return (
        <main
            className="col-span-full lg:col-span-2 space-y-3 md:space-y-4 transition-all duration-300"
            role="main"
            aria-label="Card counting interface"
        >
            {children}
        </main>
    )
})

MainContent.displayName = 'AppLayout.MainContent'

/**
 * Sidebar section component
 * Contains ControlPanel and CardHistory
 */
const Sidebar = React.memo<SidebarProps>(({ children }) => {
    return (
        <aside
            className="col-span-full lg:col-span-1 space-y-3 md:space-y-4 transition-all duration-300"
            role="complementary"
            aria-label="Controls and history"
        >
            {children}
        </aside>
    )
})

Sidebar.displayName = 'AppLayout.Sidebar'

/**
 * AppLayout component - Main responsive layout container
 *
 * Layout structure:
 * - Mobile (<768px): Single column stack
 * - Tablet (768-1023px): 2-column grid (main content + sidebar)
 * - Desktop (≥1024px): 3-column grid with header spanning full width
 *
 * Features:
 * - Transparent background for modern look
 * - Responsive padding (p-4 on mobile, p-6 on desktop)
 * - Minimum height of 100vh
 * - Proper spacing between sections
 * - Smooth transitions and animations
 *
 * Requirements: 8.1, 8.3, 8.4, 8.5
 */
const AppLayoutComponent = React.memo<AppLayoutProps>(({ children }) => {
    return (
        <div className="w-full min-h-screen bg-transparent p-3 md:p-5 transition-colors duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-5 max-w-[1920px] mx-auto">
                {children}
            </div>
        </div>
    )
})

AppLayoutComponent.displayName = 'AppLayout'

export const AppLayout = Object.assign(AppLayoutComponent, {
    Header,
    MainContent,
    Sidebar
})

// Attach sub-components to AppLayout for cleaner API
AppLayout.Header = Header
AppLayout.MainContent = MainContent
AppLayout.Sidebar = Sidebar

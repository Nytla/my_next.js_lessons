'use client'
import { createContext } from "react"
// import { createContext } from "vm"

const SidebarContext = createContext({});

export function Sidebar_client() {
    return (
        <SidebarContext.Provider value={{}}>
            <div>
                <h4>This is Sidebar_client!</h4>
            </div>
        </SidebarContext.Provider>
    );
}
import type { ReactElement } from "react"
import Header from '../components/Header'
import { Outlet } from 'react-router'

const AppLayout = (): ReactElement => {
    return (
        <div>
            <Header />
            <Outlet />
        </div>
    )
}

export default AppLayout
import React from 'react'
import { router, usePage } from '@inertiajs/react'
import { Sidebar, SidebarItems, SidebarItemGroup, SidebarItem, SidebarCollapse } from 'flowbite-react'
import { HiLogout } from 'react-icons/hi'
import { filterOpenMenu } from './helpers'
import routes from './routes'
import { formatDate } from '@/utils'

export default function SidebarNav({ user }) {
    const {props: {app_name}} = usePage()
    const menus = routes.filter((item) => {
        item.open = false
        if (!item.show) {
            return null
        }
        if (user.role === null) {
            return filterOpenMenu(user, item)
        }
        if (user.role.permissions.find((p) => p.name === item.permission)) {
            return item
        }

        return filterOpenMenu(user, item)
    })

    return (
        <Sidebar aria-label="Sidebar with multi-level dropdown example">
            <SidebarItems>
                <SidebarItemGroup>
                    {menus.map((item) => (
                        <div key={item.name}>
                            {item.items === undefined ? (
                                <SidebarItem
                                    onClick={() => router.visit(item.route)}
                                    icon={item.icon}
                                    active={route().current(item.active)}
                                >
                                    {item.name}
                                </SidebarItem>
                            ) : (
                                <SidebarCollapse
                                    icon={item.icon}
                                    label={item.name}
                                    open={item.open}
                                >
                                    {item.items.map((item) => (
                                        <SidebarItem
                                            key={item.name}
                                            onClick={() =>
                                                router.visit(item.route)
                                            }
                                            icon={item.icon}
                                            active={route().current(
                                                item.active
                                            )}
                                        >
                                            {item.name}
                                        </SidebarItem>
                                    ))}
                                </SidebarCollapse>
                            )}
                        </div>
                    ))}
                    <SidebarItem
                        onClick={() => router.post(route('logout'))}
                        icon={HiLogout}
                    >
                        Logout
                    </SidebarItem>
                </SidebarItemGroup>
                <p className="text-sm font-light text-gray-900 dark:text-gray-100 text-center bottom-4 left-4 pt-10">
                    {app_name} &copy; {new Date().getFullYear()}
                </p>
            </SidebarItems>
        </Sidebar>
    )
}

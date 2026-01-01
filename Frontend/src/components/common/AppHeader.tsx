import React from 'react'

type AppHeaderProps = {
    title: string
}
const AppHeader = ({title}:AppHeaderProps) => {
  return (
    <h2 className="text-2xl font-semibold text-[#001580]">{title}</h2>
  )
}

export default AppHeader
